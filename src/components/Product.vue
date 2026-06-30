<script setup>
import {ref} from 'vue'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '../stores/cart'
import { useRouter } from 'vue-router'
//import { useWishlistStore } from '@/stores/wishlist'

const router = useRouter()
const productStore = useProductsStore()
const products = productStore.products
//const wishlist= useWishlistStore()

//view product
function view(product){
   productsStore.updateSelectedProduct(product) // keep track of the selected item
    router.push('/view_product')
}

//cart
const cartStore = useCartStore()
const cart = cartStore.cart
const dialog = ref(false)
const quantity = ref(1)

function buy(product){
    product.quantity = quantity.value
    cartStore.updateCart(product)
}

//wishlist
//const wishlistStore =useWishlistStore()


//function addToWishlist(product){
   // product.quantity = quantity.value
    //wishlistStore.updateWishlist(product)
//}
</script>

<template>
    <v-container max-width="100%">
        <v-row class="md-12 mt-12">
            <v-col>
                <div class="text-display-small">
                    Browse Products
                </div>
            </v-col>
            <v-col align="right">
                <v-btn variant="elevated" @click="dialog = true">Checkout</v-btn>
            </v-col>
            <v-divider/>
        </v-row>
        <v-row>
            <v-col v-for="product in products">
                 <v-card class="h-100 d-flex flex-column" width="300">
                    <v-img :src="product.image" height="200px" class="mt-4"></v-img>
                    <v-card-title>Name: {{ product.name }}</v-card-title>
                    <v-card-subtitle>Price: {{ product.price }}</v-card-subtitle>    
                    <v-card-text>Category: {{ product.category }}</v-card-text>
                    <v-card-text>Availability: {{ product.availability }} </v-card-text>
                    <v-card-actions class="d-flex justify-space-between">
                        <v-btn color="primary" variant="elevated" @click="buy(product)">Add to Cart</v-btn>
                        <v-btn color="primary" variant="elevated" @click="view(product)">View Product</v-btn>
                        <!-- <v-btn color="primary" variant="elevated"  @click="addToWishlist(product)"><v-icon>mdi-bookmark-outline</v-icon></v-btn> -->
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
     <!-- Checkout -->
     <v-dialog v-model="dialog" max-width="600">
        <div v-if="cart.length == 0" class="mt-12">
            <v-card>
                <v-row class="mb-12 mt-12">
                    <v-col cols="12" md="10" sm="12" align="center">
                        <div class="text-display-small">
                            Your cart is empty!
                        </div>
                    </v-col>
                    <v-col cols="12" md="2" sm="12" align="right">
                        <v-btn class="ma-2" color="primary" icon="mdi-close" @click="dialog = false"></v-btn>
                    </v-col>
                </v-row>
            </v-card>
        </div>
        <div v-else>
        <v-row>
            <v-col md="12">
                <v-card>
                    <v-row class="ma-4">
                        <v-col cols="12" md="10" sm="12">
                            <div class="text-display-small">
                                Cart
                            </div>
                        </v-col>
                        <v-col cols="12" md="2" sm="12" align="right">
                            <v-btn color="primary" icon="mdi-close" @click="dialog = false"></v-btn>
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-divider/>
                        <v-col md="6">
                            <v-list lines="two" >
                                <v-list-item
                                    v-for="item in cart"
                                    :key="item"
                                    :title="item.name"
                                    :subtitle="'Total: ' + item.price * item.quantity"
                                    color="primary"
                                ></v-list-item>
                            </v-list>
                        </v-col>
                        <v-divider/>
                    </v-row>
                    <v-card-actions>
                        <v-spacer/>
                        <v-btn variant="elevated">Pay via MPesa</v-btn>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
        </div>
    </v-dialog>
</template>