import { Box, Card, IconButton, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import type { MealWithId } from "../../types.ts";
import { NavLink } from "react-router-dom";

interface Props {
    meal: MealWithId;
    onDelete: (id: string) => void;
    deleting?: boolean;
}

const MealCard = ({ meal, onDelete, deleting = false }: Props) => {
    return (
        <Card sx={{ p: 2, mb: 2, border: "2px solid #222", borderRadius: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box>
                    <Typography color="text.secondary" sx={{ fontWeight: 700 }}>
                        {meal.mealTime}
                    </Typography>

                    <Typography>{meal.description}</Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Typography sx={{ fontWeight: 700 }}>{meal.calories} kcal</Typography>

                    <IconButton component={NavLink} to={`/meals/${meal.id}/edit`}>
                        <EditIcon />
                    </IconButton>

                    <IconButton disabled={deleting} onClick={() => onDelete(meal.id)}>
                        <DeleteIcon />
                    </IconButton>
                </Box>
            </Box>
        </Card>
    );
};

export default MealCard;