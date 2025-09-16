import React from 'react';
import {View, ScrollView} from 'react-native';
import {Text} from './UI';

const AutoCompleteDesignNo = ({isVisible, style, data, item, hide}) => {
  return isVisible ? (
    <View style={style}>
      <ScrollView nestedScrollEnabled={true} keyboardShouldPersistTaps="always">
        {data?.length == 0 ? (
          <View style={{padding: 10, width: '100%'}}>
            <Text size={14} center>
              No Deign Found
            </Text>
          </View>
        ) : (
          <>
            {data?.map((itemData, index) => {
              console.log(itemData);
              const updatedObj = {
                ...itemData,
                name: itemData.formattedName.replace('::', '   --------- '),
              };
              return <View key={index}>{item(updatedObj, hide)}</View>;
            })}
          </>
        )}
      </ScrollView>
    </View>
  ) : null;
};

export default AutoCompleteDesignNo;
