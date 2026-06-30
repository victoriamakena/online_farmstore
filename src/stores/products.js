import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
        const products= {
            0:{
                id: 1,
                name: "Tomato",
                category: "Fruit",
                price: 200,
                availability: true,
                image: '/tomato.jpg'
            },
            1:{
                id: 2,
                name: "Lemon",
                category: "Fruit",
                price: 150,
                availability: true,
                image: '/lemon.jpg'
            },
            2:{
                id: 3,
                name: "Cherry",
                category: "Fruit",
                price: 100,
                availability: true,
                image: '/cherry.jpg'
            },
            3:{
                id: 4,
                name: "Carrot",
                category: "Vegetable",
                price: 300,
                availability: true,
                image: '/carrot.jpg'
            },
            4:{
                id: 5,
                name: "Eggplant",
                category: "Vegetable",
                price: 400,
                availability: true,
                image: '/eggplant.jpg'
            },
            5:{
                id: 6,
                name: "Onion",
                category: "Vegetables",
                price: 200,
                availability: true,
                image: '/onion.jpg'
            },
            6:{
                id: 7,
                name: "Apple",
                category: "Fruit",
                price: 450,
                availability: true,
                image: '/apples.jpg'
            },
            7:{
                id: 8,
                name: "Strawberry",
                category: "Fruit",
                price: 350,
                availability: true,
                image: '/strawberries.jpg'
            },
            8:{
                id: 9,
                name: "Banana",
                category: "Fruit",
                price: 100,
                availability: true,
                image: '/banana.jpg'
            },
            9:{
                id: 10,
                name: "Watermelon",
                category: "Fruit",
                price: 250,
                availability: true,
                image: '/watermelon.jpg'
            }
        }
        const selectedProduct = ref (null)
       
        return{
            products, selectedProduct
        }
   },
   actions:{
       updateSelectedProduct (payload){
       this.selectedProduct = payload
       },
   },
   persist: true,
})