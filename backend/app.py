from flask import Flask, jsonify
import pandas as pd

app = Flask(__name__)

@app.route("/data")
def get_data():
    df = pd.read_csv("data/inventory.csv")
    alerts = []

    for _, row in df.iterrows():
        if row["stock"] < row["daily_usage"] * 3:
            alerts.append(f"{row['item']} may go out of stock in {row['location']}")

    return jsonify({
        "inventory": df.to_dict(orient="records"),
        "alerts": alerts
    })

if __name__ == "__main__":
    app.run(debug=True)
