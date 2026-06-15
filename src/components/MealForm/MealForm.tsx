import {
    Box,
    Button,
    CircularProgress,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    type SelectChangeEvent,
} from "@mui/material";
import { type ChangeEvent, type SubmitEvent, useState } from "react";
import type { Meal } from "../../types.ts";
import { mealTimes } from "../../constants.ts";

interface Props {
    initialMeal?: Meal;
    onSubmit: (meal: Meal) => Promise<void>;
    loading?: boolean;
}

const emptyMeal: Meal = {
    mealTime: "Breakfast",
    description: "",
    calories: 0,
};

const MealForm = ({ initialMeal = emptyMeal,onSubmit,loading = false }: Props) => {
    const [meal, setMeal] = useState<Meal>(initialMeal);

    const changeMeal = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent) => {
        const { name, value } = e.target;

        setMeal((prevState) => ({
            ...prevState,
            [name]: name === "calories" ? Number(value) : value,
        }));
    };

    const submitForm = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const description = meal.description.trim();

        if (description === "" || meal.calories <= 0) {
            return;
        }

        await onSubmit({
            ...meal,
            description,
        });
    };

    return (
        <Box
            component="form"
            onSubmit={submitForm}
            sx={{
                maxWidth: 500,
                mx: "auto",
                border: "2px solid #222",
                p: 3,
                borderRadius: 1,
            }}
        >
            <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel id="meal-time-label">Meal time</InputLabel>
                <Select
                    labelId="meal-time-label"
                    label="Meal time"
                    name="mealTime"
                    value={meal.mealTime}
                    onChange={changeMeal}
                >
                    {mealTimes.map((time) => (
                        <MenuItem key={time} value={time}>
                            {time}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <TextField
                fullWidth
                label="Description"
                name="description"
                value={meal.description}
                onChange={changeMeal}
                sx={{ mb: 2 }}
                required
            />
            <TextField
                fullWidth
                label="Calories"
                name="calories"
                type="number"
                value={meal.calories}
                onChange={changeMeal}
                sx={{ mb: 2 }}
                required
            />
            <Button type="submit" variant="contained" disabled={loading}>
                {loading ? <CircularProgress size={24} color="inherit" /> : "Save"}
            </Button>
        </Box>
    );
};

export default MealForm;