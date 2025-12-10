import { Component, OnInit } from '@angular/core';
import { RickService } from '../../service/rick/rick-service';

@Component({
  selector: 'app-rick-list',
  templateUrl: './rick-list.html',
  styleUrls: ['./rick-list.scss']
})
export class RickList implements OnInit {

  characters: any[] = [];

  constructor(private _RickService: RickService) {}

  ngOnInit(): void {
    this._RickService.getCharacters().subscribe((resp: any) => {
      this.characters = resp.results;
    });
  }
}
