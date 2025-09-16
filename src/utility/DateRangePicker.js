import React, { Component } from 'react'
import { Text, View, BackHandler,TouchableOpacity,Alert } from 'react-native'
import { Calendar, defaultStyle } from 'react-native-calendars'
import {colors,screen} from '../components/Design'
const XDate = require('xdate');

export default class DateRangePicker extends Component {

  state = { isFromDatePicked: false, isToDatePicked: false,isButtonVisible:false, markedDates: {} }

  componentDidMount() {
    this.backHandler = BackHandler.addEventListener(
      "hardwareBackPress", () => {
      this.props.hide()
      return true
    }
    );
    this.setupInitialRange()
  }
  componentWillUnmount() {
    this.backHandler.remove();
  }

  onDayPress = (day) => {
    if (!this.state.isFromDatePicked || (this.state.isFromDatePicked && this.state.isToDatePicked)) {
      this.setupStartMarker(day)
    } else if (!this.state.isToDatePicked) {
      let markedDates = { ...this.state.markedDates }
      let [mMarkedDates, range] = this.setupMarkedDates(this.state.fromDate, day.dateString, markedDates)
      if (range >= 0) {
        this.setState({ isFromDatePicked: true, isToDatePicked: true, markedDates: mMarkedDates,toDate: day.dateString })
        //this.props.onSuccess(this.state.fromDate, day.dateString)
      } else {
        this.setupStartMarker(day)
      }
    }
setTimeout(()=>{
  if(this.state.fromDate!=undefined && this.state.fromDate!="" && this.state.toDate!=undefined && this.state.toDate!="")
  {
   this.setState({isButtonVisible:true});
  }
  else{
    this.setState({isButtonVisible:false});
  }
},500)

  }

  setupStartMarker = (day) => {
    let markedDates = { [day.dateString]: { startingDay: true, color: colors.tute, textColor: "#fff" } }
    this.setState({ isFromDatePicked: true, isToDatePicked: false, fromDate: day.dateString,toDate:'', markedDates: markedDates })
  }

  setupMarkedDates = (fromDate, toDate, markedDates) => {
    let mFromDate = new XDate(fromDate)
    let mToDate = new XDate(toDate)
    let range = mFromDate.diffDays(mToDate)
    if (range >= 0) {
      if (range == 0) {
        markedDates = { [toDate]: { color: '#eee', textColor: "#111" } }
      } else {
        for (var i = 1; i <= range; i++) {
          let tempDate = mFromDate.addDays(1).toString('yyyy-MM-dd')
          if (i < range) {
            markedDates[tempDate] = { color: '#eee', textColor: "#111" }
          } else {
            markedDates[tempDate] = { endingDay: true, color: colors.tute, textColor: "#fff" }
          }
        }
      }
    }
    return [markedDates, range]
  }

  setupInitialRange = () => {
    if (!this.props.initialRange) return
    let [fromDate, toDate] = this.props.initialRange
    let markedDates = { [fromDate]: { startingDay: true, color: this.props.theme.markColor, textColor: this.props.theme.markTextColor } }
    let [mMarkedDates, range] = this.setupMarkedDates(fromDate, toDate, markedDates)
    this.setState({ markedDates: mMarkedDates, fromDate: fromDate })
  }

  render() {
    return (
      
        <View style={{
          width: screen.w('100%'),
          position: 'absolute',
          zIndex: 999999999,
          padding: 50,
          height: screen.h('100%'),
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          flex: 1,
          justifyContent: 'center',
          margin: 'auto',
          backgroundColor: 'rgba(1,1,1,.5)'
        }}>
          <Calendar {...this.props}
            markingType={'period'}
            current={this.state.fromDate}
            
            markedDates={this.state.markedDates}
            onDayPress={(day) => { this.onDayPress(day) }} />
            
              <View
              style={{
                backgroundColor:"#fff",
                display: 'flex',
                alignItems:'center',
                padding:20
              }}>
              {
              (this.state.isButtonVisible==true)?<TouchableOpacity style={{
                backgroundColor:colors.tute,
                margin:'auto',
                marginTop:0,
                marginBottom:0,
                width:100,
                display: 'flex',
                alignItems:'center',
                padding:8,
                borderRadius:10
              }}
              onPress={()=>{
                if(this.state.fromDate!=undefined && this.state.fromDate!="" && this.state.toDate!=undefined && this.state.toDate!="")
                {
                  this.props.onSuccess(this.state.fromDate,this.state.toDate)
                  this.props.hide()
                }
                else{
                  Alert.alert('Date Range',"Please Select Valid Date Range");
                }
              }}>
                <Text style={[{color:'#fff'}]}>
                  Ok
                </Text>
              </TouchableOpacity>
              
              :null
            }
            </View>
            
        </View>
       
    )
  }
}

DateRangePicker.defaultProps = {
  theme: { markColor: colors.tute, markTextColor: '#ffffff' }
};

