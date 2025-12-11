import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GokuResults } from '@app/models/apiGokuModel';
import { GokuService } from '@app/service/Goku/goku-service';

@Component({
  selector: 'app-goku-list',
  imports: [],
  templateUrl: './goku-list.html',
  styleUrl: './goku-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GokuList implements OnInit {

  protected results: GokuResults[] = [];

  constructor(private gokuservice: GokuService, private _router: Router){}

  ngOnInit():void{
   this.gokuservice.getCharacters().subscribe(ApiGokuModel => {
  this.results = ApiGokuModel.items;
  console.log(ApiGokuModel);
  });

  }

  navigateToDetail(id: number) {
  this._router.navigate(['/gokuDetail', id]);
}

}
