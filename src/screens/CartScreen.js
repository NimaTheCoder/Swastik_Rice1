import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Dimensions,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {removeFromCart, clearCart,addToCart} from '../redux/reducerSlice/NewCartSlice';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Image } from 'react-native-svg';
 

const {width} = Dimensions.get('window');

const CartScreen = (props) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.cartItems);
  console.log('cartItems', cartItems)
  
  // Calculate total items and price (assuming items have price property)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);

  const handleRemoveItem = (id, name) => {
    dispatch(removeFromCart(id))
  };

  const handleClearCart = () => {
    dispatch(clearCart())
  };
const renderCartItem = ({ item }) => {
 

  return (
    <View style={styleCard.card}>
      {/* Info */}
      <View style={styleCard.cardInfo}>
        <Text style={styleCard.itemName}>{item.name}</Text>
        <Text style={styleCard.itemPrice}>₹{item.price}</Text>
        <Text style={styleCard.itemSubtitle} numberOfLines={2}>
          {item.productName}
        </Text>
      </View>

      {/* Image + Add/Quantity */}
    <View style={styleCard.cardImageContainer}>
  {item.image ? (
    <Image
      source={{ uri: item.image }}
      style={styleCard.cardImage}
      resizeMode="cover"
    />
  ) : (
    <View style={styleCard.placeholderImage}>
      <Text style={styleCard.placeholderIcon}>🍚</Text>
    </View>
  )}

  {item.quantity > 0 ? (
    <View style={styleCard.quantityContainer}>
      <TouchableOpacity
        style={styleCard.quantityButton}
        onPress={() => dispatch(removeFromCart(item))}
      >
        <Text style={styleCard.quantityButtonText}>-</Text>
      </TouchableOpacity>
      <Text style={styleCard.quantity}>{item.quantity}</Text>
      <TouchableOpacity
        style={styleCard.quantityButton}
        onPress={() => dispatch(addToCart(item))}
      >
        <Text style={styleCard.quantityButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  ) : (
    <TouchableOpacity
      style={styleCard.addButton}
      onPress={() => dispatch(addToCart(item))}
    >
      <Text style={styleCard.addButtonText}>ADD +</Text>
    </TouchableOpacity>
  )}
</View>

    </View>
  );
};

  // const renderCartItem = ({item, index}) => (
  //   <View style={styles.cartItem}>
  //     <View style={styles.itemImagePlaceholder}>
  //       <Text style={styles.itemImageText}>📦</Text>
  //     </View>
      
  //     <View style={styles.itemContent}>
  //       <View style={styles.itemInfo}>
  //         <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
  //         <Text style={styles.itemSubtitle}>Fresh & Premium Quality</Text>
          
  //         <View style={styles.quantityPriceRow}>
  //           <View style={styles.quantityContainer}>
  //             <TouchableOpacity style={styles.quantityButton}>
  //               <Text style={styles.quantityButtonText}>-</Text>
  //             </TouchableOpacity>
  //             <Text style={styles.quantity}>{item.quantity}</Text>
  //             <TouchableOpacity style={styles.quantityButton}>
  //               <Text style={styles.quantityButtonText}>+</Text>
  //             </TouchableOpacity>
  //           </View>
            
  //           {item.price && (
  //             <View style={styles.priceSection}>
  //               <Text style={styles.originalPrice}>${(item.price * 1.2).toFixed(2)}</Text>
  //               <Text style={styles.price}>${(item.price * item.quantity).toFixed(2)}</Text>
  //             </View>
  //           )}
  //         </View>
  //       </View>
        
  //       <TouchableOpacity
  //         style={styles.removeButton}
  //         onPress={() => handleRemoveItem(item.id, item.name)}
  //         activeOpacity={0.7}
  //       >
  //         <Text style={styles.removeButtonText}>🗑️</Text>
  //       </TouchableOpacity>
  //     </View>
  //   </View>
  // );

  const renderEmptyCart = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconContainer}>
        <Text style={styles.emptyIcon}>🛒</Text>
      </View>
      <Text style={styles.emptyTitle}>Your cart is empty</Text>
      <Text style={styles.emptySubtitle}>Discover amazing products and add them to your cart</Text>
      <TouchableOpacity style={styles.shopNowButton}>
        <Text style={styles.shopNowButtonText}>Start Shopping</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
     <View style={styles.header}>
  {/* Left back button */}
<TouchableOpacity
  style={styles.backButton}
  onPress={() => props.navigation.goBack()}>
  <Ionicons name="arrow-back" size={24} color="#fff" />
</TouchableOpacity>


  {/* Centered title + subtitle */}
  <View style={styles.headerCenter}>
    <Text style={styles.headerTitle}>My Cart</Text>
    
  </View>

  {/* Placeholder right view to balance spacing */}
  <View style={styles.headerRight} />
</View>


      {cartItems.length === 0 ? (
        renderEmptyCart()
      ) : (
        <>
          

          <FlatList
            data={cartItems}
            keyExtractor={item => item.id.toString()}
            renderItem={renderCartItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />

          {cartItems.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClearCart}
              activeOpacity={0.8}
            >
              <Text style={styles.clearButtonText}> Clear Cart</Text>
            </TouchableOpacity>
          )}
        </>
      )}

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          {/* <View style={styles.billSummary}>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Item total ({totalItems} items)</Text>
              <Text style={styles.billValue}>${totalPrice.toFixed(2)}</Text>
            </View>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Delivery fee</Text>
              <Text style={styles.billValue}>$2.99</Text>
            </View>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Platform fee</Text>
              <Text style={styles.billValue}>$0.99</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.billRow}>
              <Text style={styles.totalLabel}>Grand Total</Text>
              <Text style={styles.totalPrice}>${(totalPrice + 3.98).toFixed(2)}</Text>
            </View>
            <View style={styles.savingsRow}>
              <Text style={styles.savingsText}>💰 You saved $5.00 on this order!</Text>
            </View>
          </View> */}
          
          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={() => {/* Handle checkout */}}
            activeOpacity={0.9}
          >
            <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
           
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
 
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f1cf26', // cart theme color
    paddingVertical: 12,
    paddingHorizontal: 15,
    elevation: 4, // shadow for Android
    shadowColor: '#000', // shadow for iOS
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#fff',
    opacity: 0.9,
  },
  headerRight: {
    width: 30, // balances back button width so title stays centered
  },
 
  badge: {
    backgroundColor: '#f1CF26',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 24,
    alignItems: 'center',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e8',
    marginHorizontal: 20,
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#28a745',
  },
  deliveryIconContainer: {
    marginRight: 12,
  },
  deliveryIcon: {
    fontSize: 20,
  },
  deliveryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#28a745',
    marginBottom: 2,
  },
  deliverySubtitle: {
    fontSize: 12,
    color: '#6c757d',
  },
  listContainer: {
    padding: 20,
    paddingTop: 16,
  },
  cartItem: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  itemImagePlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemImageText: {
    fontSize: 24,
  },
  itemContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemInfo: {
    flex: 1,
    paddingRight: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
    lineHeight: 22,
  },
  itemSubtitle: {
    fontSize: 12,
    color: '#6c757d',
    marginBottom: 12,
  },
  quantityPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 2,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  quantityButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
  },
  quantity: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
    marginHorizontal: 12,
    minWidth: 20,
    textAlign: 'center',
  },
  priceSection: {
    alignItems: 'flex-end',
  },
  originalPrice: {
    fontSize: 12,
    color: '#6c757d',
    textDecorationLine: 'line-through',
    marginBottom: 2,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#28a745',
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    fontSize: 14,
  },
  separator: {
    height: 12,
  },
  clearButton: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginVertical: 8,
    padding: 12,
    borderRadius: 22,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1CF26',
  },
  clearButtonText: {
    color: '#f1CF26',
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  billSummary: {
    padding: 20,
    paddingBottom: 12,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  billLabel: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
  },
  billValue: {
    fontSize: 14,
    color: '#212529',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#e9ecef',
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212529',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#28a745',
  },
  savingsRow: {
    marginTop: 8,
    padding: 8,
    backgroundColor: '#fff3cd',
    borderRadius: 8,
  },
  savingsText: {
    fontSize: 12,
    color: '#856404',
    fontWeight: '600',
    textAlign: 'center',
  },
  checkoutButton: {
    backgroundColor: '#f1CF26',
    marginHorizontal: 20,
    marginBottom: 20,
    marginTop: 8,
    padding: 12,
    borderRadius: 22,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#f1CF26',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  checkoutButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  checkoutButtonSubtext: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyIcon: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
  },
  shopNowButton: {
    backgroundColor: '#1CF26',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 4,
    shadowColor: '#1CF26',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  shopNowButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
});


const styleCard = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginVertical: 8,
    paddingVertical:4,
    paddingHorizontal:12,
    elevation: 3, // shadow for Android
    shadowColor: '#000', // shadow for iOS
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  cardInfo: {
    flex: 1,
    paddingRight: 10,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    marginVertical: 4,
    color: '#000',
  },
  itemSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  moreButton: {
    marginTop: 6,
  },
  moreText: {
    fontSize: 12,
    color: '#007bff',
  },
  placeholderImage: {
  width: '100%',
  height: '100%',
  backgroundColor: '#f5f5f5',
  justifyContent: 'center',
  alignItems: 'center',
},
placeholderIcon: {
  fontSize: 28,
},

  cardImageContainer: {
    width: 90,
    height: 90,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  addButton: {
    position: 'absolute',
    bottom: 5,
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#28a745',
  },
  addButtonText: {
    fontSize: 12,
    color: '#28a745',
    fontWeight: '600',
  },
  quantityContainer: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#28a745',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  quantityButton: {
    paddingHorizontal: 6,
    paddingVertical: 4,

  },
  quantityButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#28a745',
  },
  quantity: {
    fontSize: 14,
    fontWeight: '600',
    marginHorizontal: 6,
  },
});

export default CartScreen;