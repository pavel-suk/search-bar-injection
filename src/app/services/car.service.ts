import { Injectable } from "@angular/core";
import { Car } from "../models/car";
import { SearchService } from "./search.service";

@Injectable()
export class CarService implements SearchService<Car> {
    search(): Car[] {
        return new Array<Car>();
    }
}