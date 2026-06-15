import {AppBar, Container, Toolbar, Typography} from "@mui/material";
import {NavLink, Route, Routes} from "react-router-dom";
import MealsPage from "./pages/MealsPage/MealsPage";
import MealFormPage from "./pages/MealFormPage/MealFormPage.tsx";

const App = () => {
    return(
        <>
            <AppBar position="static" color="inherit">
                <Toolbar>
                    <Typography
                        component={NavLink}
                        to="/"
                        variant="h5"
                        sx={{
                            fontWeight: 700,
                            textDecoration: "none",
                            color: "inherit",
                            cursor: "pointer",
                        }}
                    >
                        Calorie tracker
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container sx={{ mt: 4 }}>
                <Routes>
                    <Route path="/" element={<MealsPage />} />
                    <Route path="/meals/new" element={<MealFormPage />} />
                    <Route path="/meals/:id/edit" element={<MealFormPage isEdit />} />
                </Routes>
            </Container>
        </>
    )

}

export default App
