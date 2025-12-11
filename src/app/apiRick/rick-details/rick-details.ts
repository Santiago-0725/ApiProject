import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RickService } from '../../service/rick/rick-service';
import { RickDetailResponse } from '../../models/apiDetailRickModel';

@Component({
  selector: 'app-rick-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rick-details.html',
  styleUrl: './rick-details.scss'
})
export class RickDetails implements OnInit {

  character!: RickDetailResponse;

  constructor(
    private route: ActivatedRoute,
    private rickService: RickService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.rickService.getCharactersById(id).subscribe(data => {
      this.character = data;
      console.log('Detalles Rick:', data);
    });
  }

}
