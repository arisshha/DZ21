function Product(o){ this.id=o.id; this.title=o.title; this.price=o.price; }

function Movie(o){
  Product.call(this, o);
  this.year=o.year; this.country=o.country; this.slogan=o.slogan;
  this.genres=o.genres||[]; this.durationMin=o.durationMin;
  this.format=o.format||null; this.posterUrl=o.posterUrl;
}
Movie.prototype = Object.create(Product.prototype);
Movie.prototype.constructor = Movie;

Movie.prototype.durationHuman = function(){
  var total = Number(this.durationMin)||0;
  var h = Math.floor(total/60), m = total%60;
  var hh = ('0'+h).slice(-2), mm = ('0'+m).slice(-2);
  return total + ' мин. / ' + hh + ':' + mm;
};

function row(k,v){ return '<div class="row"><div class="key">'+k+'</div><div class="value">'+v+'</div></div>'; }

Movie.prototype.renderCard = function(onAdd){
  var el = document.createElement('article'); el.className = 'movie-card';
  var genresHtml = this.genres.map(function(g){ return '<a href="#">'+g+'</a>'; }).join(', ');
  el.innerHTML =
    '<img class="poster" src="'+ this.posterUrl +'" alt="'+ this.title +'">' +
    '<div class="info">' +
      '<div class="title-row">' +
        '<div class="title">'+ this.title +'</div>' +
        (this.format ? '<div class="badge">'+ this.format +'</div>' : '') +
      '</div>' +
      '<div class="meta">The Avengers</div>' +
      '<div class="table">' +
        row('год','<a href="#">'+ this.year +'</a>') +
        row('страна','<a href="#">'+ this.country +'</a>') +
        row('слоган','«'+ this.slogan +'»') +
        row('жанр', genresHtml) +
        row('время', this.durationHuman()) +
      '</div>' +
      '<div class="buy">' +
        '<div class="price">'+ this.price.toLocaleString('ru-RU') +' ₽</div>' +
        '<button class="btn" type="button">Добавить в корзину</button>' +
      '</div>' +
    '</div>';
  var self = this;
  el.querySelector('.btn').addEventListener('click', function(){ onAdd(self); });
  return el;
};

function Cart(root){ this.root=root; this.items={}; this.render(); }
Cart.prototype.add = function(p){
  if(!this.items[p.id]) this.items[p.id] = { product:p, qty:0 };
  this.items[p.id].qty += 1; this.render();
};
Cart.prototype.total = function(){
  var s=0, id; for(id in this.items){ s += this.items[id].product.price * this.items[id].qty; } return s;
};
Cart.prototype.render = function(){
  var html='', id, e;
  for(id in this.items){
    e=this.items[id];
    html += '<div>'+ e.product.title +' × '+ e.qty +' — '+ (e.product.price*e.qty).toLocaleString('ru-RU') +' ₽</div>';
  }
  this.root.innerHTML =
    '<div class="title">Корзина</div>'+
    '<div class="items">'+ (html || '<div>Пусто</div>') +'</div>'+
    '<div class="total"><span>Итого</span><span>'+ this.total().toLocaleString('ru-RU') +' ₽</span></div>';
};

var cart = new Cart(document.getElementById('cart'));
var avengers = new Movie({
  id:'avengers-2012',
  title:'Мстители',
  year:2012,
  country:'США',
  slogan:'Avengers Assemble',
  genres:['фантастика','боевик','фэнтези','приключения'],
  durationMin:137,
  format:'IMAX',
  posterUrl:'https://avatars.mds.yandex.net/get-kinopoisk-image/1898899/972b7f43-9677-40ce-a9bc-02a88ad3919d/300x450',
  price:399
});

document.getElementById('catalog').appendChild(
  avengers.renderCard(function(p){ cart.add(p); })
);