import { HttpService } from './service/http.service';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  locationArrray: any[] = [];
  selName: string = '';
  weather: any[] = [];
  content ='';
  step = 1;
  menu: any[]=[];
  constructor(private httpService: HttpService) { }
  ngOnInit(): void {
    this.httpService.getApi('https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-045?Authorization=CWA-07A764C2-8150-4287-B059-951B08997800')
      .subscribe((res: any) => {
        this.locationArrray = res.records.Locations[0].Location;
        console.log(res);


      })


  }
  seleccityName(city: string, weatherData: any) {
    this.selName = city;
    this.weather = weatherData;
    this.step = 2;
    // console.log(this.weather);

  }
  elemen(data:string){
    this.content=data;
    console.log(this.content);
  }

  selectCity(city: any) {
    this.step = 2;


  }
  res(){
    location.reload();
  }
}
