import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Dedicated 404 (Not Found) page for routes that do not exist (Member 2).
 */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFoundComponent {}
