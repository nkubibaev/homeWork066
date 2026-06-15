import { Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosApi from "../../axiosApi.ts";
import type { Meal } from "../../types.ts";
import MealForm from "../../components/MealForm/MealForm.tsx";

interface Props {
    isEdit?: boolean;
}

const MealFormPage = ({ isEdit = false }: Props) => {
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);

    const submitMeal = async (meal: Meal) => {
        setSaving(true);

        try {
            await axiosApi.post("/meals.json", meal);
            navigate("/");
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
                {isEdit ? "Edit meal" : "Add new meal"}
            </Typography>

            <MealForm onSubmit={submitMeal} loading={saving} />
        </>
    );
};

export default MealFormPage;