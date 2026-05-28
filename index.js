import express from 'express';
import axios from 'axios';
import expressEjsLayouts from 'express-ejs-layouts';

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(expressEjsLayouts);
app.set('layout', 'layouts/main.ejs');

app.get("/", (req, res) => {
    res.render("index.ejs");
})

app.get("/pour", async (req, res) => {
    try {
        const result = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/random.php");
        const cocktail = result.data.drinks[0];
        const ingredients = [];
        for (let i = 1; i <= 15; i++) {
            let ingredient = cocktail[`strIngredient${i}`];
            let measure = cocktail[`strMeasure${i}`];
            if (ingredient && measure) {
                ingredients.push({ingredient, measure});
            }
        }
        // console.log(cocktail);
        res.render("cocktail.ejs", { cocktail, ingredients });
    } catch (error) {
        res.status(500);
        console.error("Failed to make request:", error.response.data);
    }
})

app.listen(port, () => {
    console.log(`Server is listening on port: ${port}`);
})