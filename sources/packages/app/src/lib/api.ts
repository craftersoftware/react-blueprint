import { getItem, parseDescriptor } from '@craftercms/content';
import { Item } from '@craftercms/models';
import { map } from 'rxjs';

export function getModel(path = '/site/website/index.xml') {
  // @ts-expect-error - flatten is a valid prop and it will be in the getItem type (CrafterConfig) in the next @craftercms/models release
  return getItem(path, { flatten: true }).pipe(
    map((item: Item) => {
      const instance = parseDescriptor(item.descriptorDom);
      instance.craftercms.path = path;
      return instance;
    })
  );
}
