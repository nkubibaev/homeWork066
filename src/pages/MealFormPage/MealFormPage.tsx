import { Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosApi from "../../axiosApi.ts";
import type { Meal } from "../../types.ts";
import MealForm from "../../components/MealForm/MealForm.tsx";
import Spinner from "../../components/Spinner/Spinner.tsx";

interface Props {
    isEdit?: boolean;
}

const MealFormPage = ({ isEdit = false }: Props) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [meal, setMeal] = useState<Meal | null>(null);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (isEdit && id) {
            const fetchMeal = async () => {
                setLoading(true);

                try {
                    const { data } = await axiosApi.get<Meal>(`/meals/${id}.json`);
                    setMeal(data);
                } finally {
                    setLoading(false);
                }
            };

            void fetchMeal();
        }
    }, [isEdit, id]);

    const submitMeal = async (mealData: Meal) => {
        setSaving(true);

        try {
            if (isEdit && id) {
                await axiosApi.put(`/meals/${id}.json`, mealData);
            } else {
                await axiosApi.post("/meals.json", mealData);
                navigate("/");
            }
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <Spinner />;
    }

    return (
        <>
            <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
                {isEdit ? "Edit meal" : "Add new meal"}
            </Typography>

            {isEdit ? (
                meal && (
                    <MealForm
                        initialMeal={meal}
                        onSubmit={submitMeal}
                        loading={saving}
                    />
                )
            ) : (
                <MealForm onSubmit={submitMeal} loading={saving} />
            )}
        </>
    );
};

export default MealFormPage;