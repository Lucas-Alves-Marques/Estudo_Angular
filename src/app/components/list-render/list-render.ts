import { Component } from '@angular/core';
import { Animal } from '../../interfaces/Animal';

@Component({
  imports: [],
  selector: 'app-list-render',
  styleUrl: './list-render.css',
  templateUrl: './list-render.html',
})

export class ListRender {

  animals: Animal[] = [

    { name: 'Turca', type: 'Dog', age: 4 },
    { name: 'Tom', type: 'Cat', age: 10 },
    { name: 'Frida', type: 'Dog', age: 5 },
    { name: 'Bob', type: 'Horse', age: 1 },

  ];

  animalDetails = '';

  showAge(animal: Animal){

    this.animalDetails = `O pet ${animal.name} tem ${animal.age} anos`;

  };

};
