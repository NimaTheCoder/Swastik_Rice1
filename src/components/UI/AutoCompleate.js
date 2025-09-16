import React from 'react';
import {View, ScrollView} from 'react-native';
import {Text} from './UI';

export default class AutoCompleateServer extends React.Component {
  render() {
    const {data, isVisible, style, item} = this.props;

    if (!isVisible) return null;

    return (
      <View style={style}>
        <ScrollView
          nestedScrollEnabled={true}
          keyboardShouldPersistTaps="always">
          {!data || data.length === 0 ? (
            <View style={{padding: 10, width: '100%'}}>
              <Text center>Data Not Found</Text>
            </View>
          ) : (
            data.map((item, index) => {
              const updatedObj = {
                ...item,
                name: item.name,
              };
              return <View key={index}>{this.props.item(updatedObj)}</View>;
            })
          )}
        </ScrollView>
      </View>
    );
  }
}
