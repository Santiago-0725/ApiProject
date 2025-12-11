import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { BartResults } from '@app/models/apiBartModel';
import { BartService } from '@app/service/Bart/bart-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bart-list',
  imports: [],
  templateUrl: './bart-list.html',
  styleUrl: './bart-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BartList implements OnInit {

  protected results: BartResults[] = [];

  constructor(private bartservice: BartService, private _router: Router){}

  ngOnInit():void{
    this.bartservice.getCharacters().subscribe(ApiBartModel => {
      this.results = ApiBartModel.results;
      console.log(ApiBartModel);
    });
  }

  navigateToDetail(id: number){
    this._router.navigate(['/bartDetail', id]);
  }
}
