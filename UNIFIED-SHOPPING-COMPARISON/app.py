from flask import Flask, render_template, request
import pandas as pd

app = Flask(__name__)

# Load product dataset
df = pd.read_csv("products.csv")

# Remove extra spaces from column names
df.columns = df.columns.str.strip()


@app.route("/", methods=["GET", "POST"])
def home():

    search = request.form.get("search", "").strip()

    # Search product
    if search:
        results = df[
            df["Product_Name"].str.contains(
                search,
                case=False,
                na=False
            )
        ]
    else:
        results = df

    products = []

    for _, row in results.iterrows():

        prices = {
            "Amazon": row["Amazon"],
            "Flipkart": row["Flipkart"],
            "Myntra": row["Myntra"]
        }

        # Find lowest price
        best_platform = min(prices, key=prices.get)
        best_price = prices[best_platform]

        products.append({
            "Product_Name": row["Product_Name"],
            "Category": row["Category"],
            "Amazon": row["Amazon"],
            "Flipkart": row["Flipkart"],
            "Myntra": row["Myntra"],
            "Best_Platform": best_platform,
            "Best_Price": best_price
        })

    return render_template(
        "index.html",
        products=products,
        search=search
    )


if __name__ == "__main__":
    app.run(debug=True)