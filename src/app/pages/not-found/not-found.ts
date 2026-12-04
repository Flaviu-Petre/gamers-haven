import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Pagină dedicată 404 (Not Found) pentru rute inexistente (Membru 2).
 */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFoundComponent {}
