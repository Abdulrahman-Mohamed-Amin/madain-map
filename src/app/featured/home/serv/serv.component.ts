import { Component } from '@angular/core';
import { RouterModule } from "@angular/router";
import { TranslateModule } from '@ngx-translate/core';
import { ServicesService } from '../../../core/services/services.service';
import { Service } from '../../../core/interface/service';
import { environment } from '../../../../environments/environment';
import { LanguageService } from '../../../core/language.service';

@Component({
  selector: 'app-serv',
  standalone: true,
  imports: [RouterModule, TranslateModule],
  templateUrl: './serv.component.html',
  styleUrl: './serv.component.css'
})
export class ServComponent {
  services: Service[] = []
  url = environment.mediaUrl
  lang:string = ''

  constructor(private _service: ServicesService , private _lang:LanguageService) {}

  ngOnInit() {
    this._lang.currentLang$.subscribe(res =>{
      this.lang = res
    })
    this.getSevices()
  }

  getSevices() {
    this._service.getService().subscribe(res =>{
      this.services = res
    })
  }
}
