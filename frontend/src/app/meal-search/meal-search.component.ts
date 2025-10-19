import { Component } from '@angular/core';
import { MealService } from '../meal.service';

@Component({
  selector: 'app-meal-search',
  templateUrl: './meal-search.component.html'
})
export class MealSearchComponent {
  query = '';
  meals: any[] = [];

  constructor(private mealService: MealService) {}

  search() {
    if (!this.query.trim()) return;
    this.mealService.searchMeals(this.query).subscribe((data: any) => {
      this.meals = data;
    });
  }

  addMeal(meal: any) {
    const ingredients = Object.keys(meal)
      .filter(k => k.startsWith('strIngredient') && meal[k])
      .map(k => meal[k])
      .join(',');
    const mealData = { mealId: meal.idMeal, mealName: meal.strMeal, ingredients };
    this.mealService.addMeal(mealData).subscribe(() => alert('Meal added!'));
  }
}
