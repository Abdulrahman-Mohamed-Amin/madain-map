import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ProjectsService } from '../../../core/services/projects.service';
import { Project } from '../../../core/interface/project';
import { CardComponent } from "../../../shared/card/card.component";

@Component({
  selector: 'app-proj',
  standalone: true,
  imports: [RouterModule, TranslateModule, CardComponent],
  templateUrl: './proj.component.html',
  styleUrl: './proj.component.css',
})
export class ProjComponent implements OnInit{
  projects:Project[] = []
  constructor(private _project:ProjectsService) {}

  ngOnInit(): void {
    this.getprojects()
  }

  getprojects(){
    this._project.getProjets().subscribe(res =>{
      this.projects = res.filter(p => p.projectStatusArName !== "قريبا")
    })
  }

}
