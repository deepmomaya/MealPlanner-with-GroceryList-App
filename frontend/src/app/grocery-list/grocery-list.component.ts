import { Component, OnInit } from '@angular/core';
import { MealService } from '../meal.service';

@Component({
  selector: 'app-grocery-list',
  templateUrl: './grocery-list.component.html'
})
export class GroceryListComponent implements OnInit {
  items: string[] = [];

  constructor(private mealService: MealService) {}

  ngOnInit() { this.loadGroceryList(); }

  loadGroceryList() {
    this.mealService.getGroceryList().subscribe(data => this.items = data);
  }
}
