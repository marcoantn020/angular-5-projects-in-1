import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {TarefaService} from "./shared";
import { ListarTarefasComponent } from './listar-tarefas';
import {RouterModule} from "@angular/router";
import { TarefaConcluidaDirective } from './shared';
import {FormsModule} from "@angular/forms";
import { CadastrarTarefaComponent } from './cadastrar-tarefa';
import { EditarTarefaComponent } from './editar-tarefa';

@NgModule({
  declarations: [
    ListarTarefasComponent,
    TarefaConcluidaDirective,
    CadastrarTarefaComponent,
    EditarTarefaComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  providers: [
    TarefaService
  ]
})
export class TarefasModule { }
