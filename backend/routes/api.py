from flask import Blueprint, request, jsonify
from services.recommender import get_recommendations, get_title_details
from services.tmdb_client import get_trending

api_bp = Blueprint("api", __name__)


@api_bp.route("/trending", methods=["GET"])
def trending():
    try:
        data = get_trending("all", "week")
        results = [
            {
                "id":         item.get("id"),
                "title":      item.get("title") or item.get("name"),
                "year":       (item.get("release_date") or item.get("first_air_date") or "")[:4],
                "rating":     round(item.get("vote_average", 0), 1),
                "poster":     f"https://image.tmdb.org/t/p/w500{item['poster_path']}"
                              if item.get("poster_path") else None,
                "media_type": item.get("media_type", "movie"),
            }
            for item in data.get("results", [])
        ]
        return jsonify({"results": results}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@api_bp.route("/recommendations", methods=["POST"])
def recommendations():
    body = request.get_json(silent=True)
    if not body:
        return jsonify({"error": "Request body must be JSON"}), 400

    if not body.get("contentType"):
        return jsonify({"error": "contentType is required"}), 400

    page = int(body.get("page", 1))

    print("\n" + "=" * 50)
    print("FILTERS RECEIVED:")
    for k, v in body.items():
        print(f"  {k}: {v}")
    print("=" * 50)

    try:
        data = get_recommendations(body, page)

        print(f"PARAMS SENT: {data.get('params_used')}")
        print(f"TOTAL RESULTS: {data.get('total_results')}")
        print(f"TITLES: {[r['title'] for r in data.get('results', [])]}")
        print("=" * 50 + "\n")

        return jsonify(data), 200
    except Exception as e:
        print(f"ERROR: {e}")
        return jsonify({"error": str(e)}), 500


@api_bp.route("/details/<string:media_type>/<int:tmdb_id>", methods=["GET"])
def details(media_type, tmdb_id):
    if media_type not in ("movie", "tv"):
        return jsonify({"error": "media_type must be 'movie' or 'tv'"}), 400

    platforms_param = request.args.get("platforms", "")
    platform_ids    = [int(p) for p in platforms_param.split(",") if p]
    region          = request.args.get("region", "IN")  

    try:
        data = get_title_details(tmdb_id, media_type, platform_ids, region)
        return jsonify(data), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500