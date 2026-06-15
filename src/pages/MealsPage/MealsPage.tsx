import { Box, Button, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosApi from "../../axiosApi.ts";
import type { MealsList, MealWithId } from "../../types.ts";
import Spinner from "../../components/Spinner/Spinner.tsx";
import MealCard from "../../components/MealCard/MealCard.tsx";

const MealsPage = () => {
    const [meals, setMeals] = useState<MealWithId[]>([]);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const fetchMeals = async () => {
        setLoading(true);

        try {
            const { data } = await axiosApi<MealsList | null>("/meals.json");

            if (data) {
                const mealsList = Object.keys(data).map((id) => ({
                    id,
                    ...data[id],
                }));

                setMeals(mealsList);
            } else {
                setMeals([]);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        void fetchMeals();
    }, []);

    const deleteMeal = async (id: string) => {
        setDeleting(true);

        try {
            await axiosApi.delete(`/meals/${id}.json`);
            await fetchMeals();
        } finally {
            setDeleting(false);
        }
    };

    const totalCalories = meals.reduce((sum, meal) => {
        return sum + meal.calories;
    }, 0);

    return (
        <Box>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Typography variant="h5">
                    Total Calories: <b>{totalCalories} kcal</b>
                </Typography>

                <Button variant="outlined" component={NavLink} to="/meals/new">
                    Add new meal
                </Button>
            </Box>

            {loading ? (
                <Spinner />
            ) : (
                meals.map((meal) => (
                    <MealCard
                        key={meal.id}
                        meal={meal}
                        onDelete={deleteMeal}
                        deleting={deleting}
                    />
                ))
            )}
        </Box>
    );
};

export default MealsPage;