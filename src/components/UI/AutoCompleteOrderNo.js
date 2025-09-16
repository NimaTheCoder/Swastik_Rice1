import React from 'react';
import {View, ScrollView} from 'react-native';

const AutoCompleteOrderNo = ({isVisible, style, data, item, hide}) => {
  return isVisible ? (
    <View style={style}>
      <ScrollView nestedScrollEnabled={true} keyboardShouldPersistTaps="always">
        {data?.map((itemData, index) => {
          const updatedObj = {
            ...itemData,
            id: itemData.id,
            name: itemData.salesOrderNo,
          };
          return <View key={index}>{item(updatedObj, hide)}</View>;
        })}
      </ScrollView>
    </View>
  ) : null;
};

export default AutoCompleteOrderNo;
