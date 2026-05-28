import express from 'express';
import axios from 'axios';
import expressEjsLayouts from 'express-ejs-layouts';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressEjsLayouts);
app.set('layout', 'layouts/main');


app.get("/", (req, res) => {
    res.render("index");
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
        res.render("cocktail", { cocktail, ingredients });
    } catch (error) {
        res.status(500);
        console.error("Failed to make request:", error.response.data);
    }
})

app.listen(port, () => {
    console.log(`Server is listening on port: ${port}`);
})