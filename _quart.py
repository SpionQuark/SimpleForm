from quart import Blueprint, request, jsonify

bp = Blueprint('api', __name__)

@bp.route('/submit', methods=["POST"])
async def submit():
    data = await request.get_json()
    