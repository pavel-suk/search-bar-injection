import { Injectable } from "@angular/core";
import { SearchService } from "./search.service";
import { Bike } from "../models/bike";

@Injectable()
export class BikeService implements SearchService<Bike> {
    search() {
        return new Array<Bike>();
    }
}