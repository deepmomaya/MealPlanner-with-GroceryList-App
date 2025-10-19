import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class MealService {
  private baseUrl = 'http://localhost:5000/api/meals';
  constructor(private http: HttpClient) {}

  searchMeals(query: string) {
    return this.http.get<any[]>(`${this.baseUrl}/search?query=${query}`);
  }

  addMeal(meal: any) {
    return this.http.post(`${this.baseUrl}/add`, meal);
  }

  getGroceryList() {
    return this.http.get<string[]>(`${this.baseUrl}/grocery`);
  }
}
