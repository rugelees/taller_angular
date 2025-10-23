import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-list-series',
  templateUrl: './list-series.component.html',
  styleUrls: ['./list-series.component.css'],
  standalone: false
})
export class ListSeriesComponent implements OnInit {
  series: Array<Serie> = [];
  averageSeasons: number = 0;
  selectedSerie: Serie | null = null;

  constructor(private serieService: SerieService) { }

  ngOnInit() {
    this.getSeries();
  }

  getSeries(): void {
    this.serieService.getSeries().subscribe(series => {
      this.series = series;
      this.calculateAverage();
    });
  }

  calculateAverage(): void {
    if (this.series.length > 0) {
      const total = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
      this.averageSeasons = total / this.series.length;
    }
  }

  selectSerie(serie: Serie): void {
    console.log('Serie seleccionada:', serie.name);
    this.selectedSerie = serie;
  }
}

