import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'welcome',
})
export class WelcomePipe implements PipeTransform {
  transform(value: string, ...args: number[]): unknown {
    let total = args[0] + args[1] + args[2];
    return 'Welcome ' + value + ' ,Welcomw to XYZ company, Salary ' + total;
  }
}
