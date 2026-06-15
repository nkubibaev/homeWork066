import { Box, Card, Typography } from "@mui/material";
import type { MealWithId } from "../../types.ts";

interface Props {
    meal: MealWithId;
}

const MealCard = ({ meal }: Props) => {
    return (
        <Card sx={{ p: 2, mb: 2, border: "2px solid #222", borderRadius: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box>
                    <Typography color="text.secondary" sx={{ fontWeight: 700 }}>
                        {meal.mealTime}
                    </Typography>

                    <Typography>{meal.description}</Typography>
                </Box>

                <Typography sx={{ fontWeight: 700 }}>{meal.calories} kcal</Typography>
            </Box>
        </Card>
    );
};

export default MealCard;