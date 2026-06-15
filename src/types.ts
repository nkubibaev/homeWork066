export interface Meal {
    mealTime: string;
    description: string;
    calories: number;
}

export interface MealWithId extends Meal {
    id: string;
}

export interface MealsList {
    [id: string]: Meal;
}