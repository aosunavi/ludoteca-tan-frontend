import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { ClientService } from '../../client/client';
import { GameService } from '../../game/game';
import { LoanService } from '../loan';

@Component({
  selector: 'app-loan-edit',
  standalone: true,
  templateUrl: './loan-edit.html',
  styleUrls: ['./loan-edit.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule
  ]
})
export class LoanEditComponent implements OnInit {

  loan: any = {
    id: null,
    clientId: null,
    gameId: null,
    startDate: null,
    endDate: null
  };

  clients: any[] = [];
  games: any[] = [];

  errorMessage: string | null = null;

  constructor(
    private dialogRef: MatDialogRef<LoanEditComponent>,
    private clientService: ClientService,
    private gameService: GameService,
    private loanService: LoanService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    if (this.data) {
      this.loan = { ...this.data };
    }

    this.loadClients();
    this.loadGames();
  }

  loadClients(): void {
    this.clientService.getClients().subscribe(result => {
      this.clients = result;
    });
  }

  loadGames(): void {
    this.gameService.getGames().subscribe(result => {
      this.games = result;
    });
  }

  save(): void {
    this.errorMessage = null;

    this.loanService.saveLoan(this.loan).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'No se pudo guardar el préstamo';
      }
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }
}