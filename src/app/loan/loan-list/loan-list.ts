import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { LoanService } from '../loan';
import { GameService } from '../../game/game';
import { ClientService } from '../../client/client';
import { LoanEditComponent } from '../loan-edit/loan-edit';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  templateUrl: './loan-list.html',
  styleUrls: ['./loan-list.scss'],
  imports: [
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule,
    MatIconModule,
    CommonModule
  ]
})
export class LoanListComponent implements OnInit {

  loans: any[] = [];
  games: any[] = [];
  clients: any[] = [];

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;

  filters = {
    gameId: null,
    clientId: null,
    date: null
  };

  displayedColumns = [
    'id',
    'game',
    'client',
    'startDate',
    'endDate',
    'actions'
  ];

  constructor(
    private loanService: LoanService,
    private gameService: GameService,
    private clientService: ClientService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadGames();
    this.loadClients();
    this.loadLoans();
  }

  loadGames(): void {
    this.gameService.getGames().subscribe(result => {
      this.games = result;
    });
  }

  loadClients(): void {
    this.clientService.getClients().subscribe(result => {
      this.clients = result;
    });
  }

  loadLoans(): void {
    this.loanService
      .getLoans(this.filters, this.pageIndex, this.pageSize)
      .subscribe(result => {
        this.loans = result.content;
        this.totalElements = result.totalElements;
      });
  }

  onPageChange(event: any): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadLoans();
  }

  clearFilters(): void {
    this.filters = {
      gameId: null,
      clientId: null,
      date: null
    };
    this.pageIndex = 0;
    this.loadLoans();
  }

  openNewLoan(): void {
    this.dialog.open(LoanEditComponent, {
      width: '500px'
    }).afterClosed().subscribe(() => this.loadLoans());
  }

  deleteLoan(id: number): void {
    this.loanService.deleteLoan(id).subscribe(() => this.loadLoans());
  }
}