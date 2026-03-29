from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from sqlalchemy import text

app = Flask(__name__)
CORS(app)

# Database Connection: Change 'password' to your MySQL root password
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+mysqlconnector://root:password@localhost/sales_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

@app.route('/api/revenue-by-category', methods=['GET'])
def get_revenue():
    # This SQL JOIN calculates total revenue per category
    sql_query = text("""
        SELECT p.category, SUM(s.quantity * p.price) as total_revenue
        FROM sales s
        JOIN products p ON s.product_id = p.product_id
        GROUP BY p.category
    """)
    
    result = db.session.execute(sql_query)
    
    # Format for Recharts: [{"category": "Electronics", "revenue": 2400}, ...]
    data = [{"category": row[0], "revenue": float(row[1])} for row in result]
    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True, port=5000)