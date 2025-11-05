import { Component } from '@angular/core';
import { Icard } from '../model/cards';

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.scss'],
})
export class cardsComponent {
  //  postArr=[]
  
  postArr:Array<Icard> = [
    {
      title: 'javascript',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in sapien ut justo mattis rutrum in mollis risus. Etiam nunc ex, ornare et sodales ac, egestas eget ex. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam at venenatis nisl. Nam vestibulum sapien ac interdum faucibus. Sed eleifend mattis ultricies. Fusce malesuada magna sapien, at convallis turpis rhoncus tincidunt. Sed turpis mauris, sagittis vel congue finibus, consectetur vel ipsum. Donec odio massa, venenatis eleifend sem at, posuere varius lectus. Sed convallis vestibulum mollis',
    },
    {
      title: 'Es-6',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in sapien ut justo mattis rutrum in mollis risus. Etiam nunc ex, ornare et sodales ac, egestas eget ex. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam at venenatis nisl. Nam vestibulum sapien ac interdum faucibus. Sed eleifend mattis ultricies. Fusce malesuada magna sapien, at convallis turpis rhoncus tincidunt. Sed turpis mauris, sagittis vel congue finibus, consectetur vel ipsum. Donec odio massa, venenatis eleifend sem at, posuere varius lectus. Sed convallis vestibulum mollis',
    },
    {
      title: 'ngRx',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in sapien ut justo mattis rutrum in mollis risus. Etiam nunc ex, ornare et sodales ac, egestas eget ex. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam at venenatis nisl. Nam vestibulum sapien ac interdum faucibus. Sed eleifend mattis ultricies. Fusce malesuada magna sapien, at convallis turpis rhoncus tincidunt. Sed turpis mauris, sagittis vel congue finibus, consectetur vel ipsum. Donec odio massa, venenatis eleifend sem at, posuere varius lectus. Sed convallis vestibulum mollis',
    },
    {
      title: 'Angular',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in sapien ut justo mattis rutrum in mollis risus. Etiam nunc ex, ornare et sodales ac, egestas eget ex. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam at venenatis nisl. Nam vestibulum sapien ac interdum faucibus. Sed eleifend mattis ultricies. Fusce malesuada magna sapien, at convallis turpis rhoncus tincidunt. Sed turpis mauris, sagittis vel congue finibus, consectetur vel ipsum. Donec odio massa, venenatis eleifend sem at, posuere varius lectus. Sed convallis vestibulum mollis',
    },
    {
      title: 'flex',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in sapien ut justo mattis rutrum in mollis risus. Etiam nunc ex, ornare et sodales ac, egestas eget ex. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam at venenatis nisl. Nam vestibulum sapien ac interdum faucibus. Sed eleifend mattis ultricies. Fusce malesuada magna sapien, at convallis turpis rhoncus tincidunt. Sed turpis mauris, sagittis vel congue finibus, consectetur vel ipsum. Donec odio massa, venenatis eleifend sem at, posuere varius lectus. Sed convallis vestibulum mollis',
    },
    {
      title: 'Sass',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in sapien ut justo mattis rutrum in mollis risus. Etiam nunc ex, ornare et sodales ac, egestas eget ex. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam at venenatis nisl. Nam vestibulum sapien ac interdum faucibus. Sed eleifend mattis ultricies. Fusce malesuada magna sapien, at convallis turpis rhoncus tincidunt. Sed turpis mauris, sagittis vel congue finibus, consectetur vel ipsum. Donec odio massa, venenatis eleifend sem at, posuere varius lectus. Sed convallis vestibulum mollis',
    },
    {
      title: 'Grid',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in sapien ut justo mattis rutrum in mollis risus. Etiam nunc ex, ornare et sodales ac, egestas eget ex. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam at venenatis nisl. Nam vestibulum sapien ac interdum faucibus. Sed eleifend mattis ultricies. Fusce malesuada magna sapien, at convallis turpis rhoncus tincidunt. Sed turpis mauris, sagittis vel congue finibus, consectetur vel ipsum. Donec odio massa, venenatis eleifend sem at, posuere varius lectus. Sed convallis vestibulum mollis',
    },
    {
      title: 'html',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in sapien ut justo mattis rutrum in mollis risus. Etiam nunc ex, ornare et sodales ac, egestas eget ex. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam at venenatis nisl. Nam vestibulum sapien ac interdum faucibus. Sed eleifend mattis ultricies. Fusce malesuada magna sapien, at convallis turpis rhoncus tincidunt. Sed turpis mauris, sagittis vel congue finibus, consectetur vel ipsum. Donec odio massa, venenatis eleifend sem at, posuere varius lectus. Sed convallis vestibulum mollis',
    },
    {
      title: 'Css',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in sapien ut justo mattis rutrum in mollis risus. Etiam nunc ex, ornare et sodales ac, egestas eget ex. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam at venenatis nisl. Nam vestibulum sapien ac interdum faucibus. Sed eleifend mattis ultricies. Fusce malesuada magna sapien, at convallis turpis rhoncus tincidunt. Sed turpis mauris, sagittis vel congue finibus, consectetur vel ipsum. Donec odio massa, venenatis eleifend sem at, posuere varius lectus. Sed convallis vestibulum mollis',
    },
  ];
}
