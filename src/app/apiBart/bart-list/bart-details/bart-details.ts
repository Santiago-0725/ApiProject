import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SimpsonsDetailModel } from '@app/models/apiDetailBartModel';
import { BartService } from '@app/service/Bart/bart-service';

@Component({
  selector: 'app-bart-details',
  imports: [],
  templateUrl: './bart-details.html',
  styleUrl: './bart-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BartDetails implements OnInit {

  character!: SimpsonsDetailModel;

  constructor(
    private route: ActivatedRoute,
    private bartService: BartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.bartService.getCharacterById(id).subscribe(data => {
      this.character = data;
      console.log('Detalles Simpsons:', data);
    });
  }
}