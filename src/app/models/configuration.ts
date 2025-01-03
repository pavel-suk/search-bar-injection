import { InjectionToken } from "@angular/core";

export const SEARCH_BAR_CONFIG = new InjectionToken<SearchBarConfig>(
    'SEARCH_BAR_CONFIG');

export interface SearchBarConfig {
    label:string
}