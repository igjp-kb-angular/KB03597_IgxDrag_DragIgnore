import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IDropDroppedEventArgs, IGX_DRAG_DROP_DIRECTIVES } from '@infragistics/igniteui-angular/directives';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_DRAG_DROP_DIRECTIVES],
})
export class Home {
  protected onDropped(evt: IDropDroppedEventArgs) {
    console.log(evt);
  }
}
