
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  constructor(private httpClient: HttpClient) { }
  getApi(url: string){
    return this.httpClient.get(url);
  }
  delApi(url: string){
    return this.httpClient.delete(url);
  }
  postApi(url: string, data:any){
    return this.httpClient.post(url,data);
}
  putApi(url:string, data:any){

    return this.httpClient.put(url,data);

}
}
