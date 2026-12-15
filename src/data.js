import redBanarasiPhoto from './red-banarasi-photo.png'
import redBanarasiVideo from './red-banarasi-video.mp4'
import greenKanjeevaramVideo from './green-kanjeevaram-video.mp4'
import greenKanjeevaramPhoto from './green-kanjeevaram-photo.png'
import blueJamdaniVideo from './blue-jamdani-video.mp4'
import blueJamdaniPhoto from './blue-jamdani-photo.png'
import yellowTussarVideo from './yellow-tussar-video.mp4'
import yellowTussarPhoto from './yellow-tussar-photo.png'
import pinkCottonVideo from './pink-cotton-video.mp4'
import pinkCottonPhoto from './pink-cotton-photo.png'
import redChanderiVideo from './red-chanderi-video.mp4'
import redChanderiPhoto from './red-chanderi-photo.png'
import greenBanarasiVideo from './green-banarasi-video.mp4'
import greenBanarasiPhoto from './green-banarasi-photo.png'
import blueKanjeevaramVideo from './blue-kanjeevaram-video.mp4'
import blueKanjeevaramPhoto from './blue-kanjeevaram-photo.png'
import pinkTussarVideo from './pink-tussar-video.mp4'
import pinkTussarPhoto from './pink-tussar-photo.png'
import ivoryOrganzaVideo from './ivory-organza-video.mp4'
import ivoryOrganzaPhoto from './ivory-organza-photo.png'
import indigoLinenVideo from './indigo-linen-video.mp4'
import indigoLinenPhoto from './indigo-linen-photo.png'

export const BRAND='Aanchal Sarees'
export const PHONE='919999999999' // WhatsApp number with country code
export const STORE={address:'Your shop number, street, city - PIN code',hours:'Mon to Sat, 11 am to 8 pm',
 email:'hello@example.com',instagram:'https://instagram.com/',facebook:'https://facebook.com/'}
export const wa=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`
const coreCategories=['Banarasi','Kanjeevaram','Jamdani','Tussar','Cotton','Chanderi']
export const categories=[...coreCategories,'Organza','Linen']
const colors=['Red','Green','Blue','Yellow','Pink']
const colorVariants={Red:['Red','Maroon','Pink'],Green:['Green','Teal','Black'],Blue:['Blue','Navy','Purple'],Yellow:['Yellow','Gold','Cream'],Pink:['Pink','Rose','Purple']}
const prices=[22999,18500,8900,6499,1699,7499,25199,4999,12500,3999,15999,2899]
const variantMedia={
 1:{Red:{img:redBanarasiPhoto,video:redBanarasiVideo}},
 2:{Green:{img:greenKanjeevaramPhoto,video:greenKanjeevaramVideo},Blue:{img:blueKanjeevaramPhoto,video:blueKanjeevaramVideo}},
 3:{Blue:{img:blueJamdaniPhoto,video:blueJamdaniVideo}},
 4:{Yellow:{img:yellowTussarPhoto,video:yellowTussarVideo},Pink:{img:pinkTussarPhoto,video:pinkTussarVideo}},
 5:{Pink:{img:pinkCottonPhoto,video:pinkCottonVideo}},
 6:{Red:{img:redChanderiPhoto,video:redChanderiVideo}},
 7:{Green:{img:greenBanarasiPhoto,video:greenBanarasiVideo}}
}
export const products=[...prices.map((price,i)=>{const variants=variantMedia[i+1]||{},defaultMedia=variants[colors[i%5]],availableColors=i===1?[...colorVariants.Green,'Blue']:i===3?[...colorVariants.Yellow,'Pink']:colorVariants[colors[i%5]];return {id:i+1,price,img:defaultMedia?.img,video:defaultMedia?.video,variants,category:coreCategories[i%6],color:colors[i%5],availableColors,
 name:`${coreCategories[i%6]} Saree`,isNew:i<6,best:i%2===0}}).filter((product,index,all)=>all.findIndex(item=>item.name===product.name)===index),
 {id:13,name:'Organza Saree',category:'Organza',price:9800,color:'Ivory',availableColors:['Ivory','Blush','Black'],variants:{Ivory:{img:ivoryOrganzaPhoto,video:ivoryOrganzaVideo}},img:ivoryOrganzaPhoto,video:ivoryOrganzaVideo,isNew:true,best:false},
 {id:14,name:'Linen Saree',category:'Linen',price:4200,color:'Natural',availableColors:['Natural','Indigo','Sage'],variants:{Indigo:{img:indigoLinenPhoto,video:indigoLinenVideo}},isNew:true,best:false}]
export const collections=['Wedding','Festive','Daily Wear','Office','Handloom','Party'].map(name=>({name}))
export const reviews=[1,2,3,4,5].map(n=>({name:`Sample Customer ${n}`,text:'Replace with a real Google review about your sarees and service.'}))
