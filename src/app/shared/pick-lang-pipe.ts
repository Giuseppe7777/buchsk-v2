import { Pipe, PipeTransform } from '@angular/core';
import { TranslationService } from '../core/services/translation.service'; 

@Pipe({
  name: 'pickLang',
  standalone: true
})
export class PickLangPipe implements PipeTransform {

  constructor(private translation: TranslationService) {}

  transform(labelObj: any): string | null {
    if (!labelObj || typeof labelObj !== 'object') {
      return null;
    }

    const lang = this.translation.currentLanguage || 'sk';

    if (labelObj[lang]) {
      return labelObj[lang];
    }
    if (labelObj['sk']) {
      return labelObj['sk'];
    }

    // fallback: перший наявний рядок
    const firstValue = Object.values(labelObj)[0];
    return typeof firstValue === 'string' ? firstValue : null;
  }
}
