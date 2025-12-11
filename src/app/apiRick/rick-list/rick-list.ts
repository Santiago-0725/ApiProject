import { Component, OnInit } from '@angular/core';
import { RickService } from '../../service/rick/rick-service';
import { RickResults } from '../../models/apiRickListModel';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rick-list',
  standalone: true,
  templateUrl: './rick-list.html',
  styleUrl: './rick-list.scss',
  imports: [CommonModule, RouterModule]
})
export class RickList implements OnInit {

protected results: RickResults[] = [];


  constructor(private rickService: RickService, private _router: Router) {}

  ngOnInit(): void {
    this.rickService.getCharacters().subscribe(ApiRickListModel => {
      this.results = ApiRickListModel.results;
      console.log(ApiRickListModel);

    });
  }

   navigateToDetail(id: number) {
    this._router.navigate(['/rickDetail', id]);
  }

}
