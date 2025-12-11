import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GokuService } from '@app/service/Goku/goku-service';
import { GokuDetailResponse } from '@app/models/apiDetailGokuModel';

@Component({
  selector: 'app-goku-details',
  standalone: true,
  imports: [],
  templateUrl: './goku-details.html',
  styleUrl: './goku-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GokuDetails implements OnInit {

  character!: GokuDetailResponse; // aseguramos que se asigna ANTES de usarlo

  constructor(
    private route: ActivatedRoute,
    private gokuService: GokuService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.gokuService.getCharacterById(id).subscribe(data => {
      this.character = data;
      console.log('Detalles Goku:', data);
    });
  }
}
