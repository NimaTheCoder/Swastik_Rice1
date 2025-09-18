import React, { useState } from 'react';
import {
  View,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  Text as TextHelper,
  TextInput,
  ScrollView
} from 'react-native';
import {styles, colors, fonts, screen} from '../Design';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import LinearGradient from 'react-native-linear-gradient';

export const Button = props => {
  return (
    <TouchableOpacity
      style={[
        props.red != undefined ? styles.bgRed : styles.bgBlack,
        props.ml != undefined ? {marginLeft: props.ml} : null,
        props.mr != undefined ? {marginRight: props.mr} : null,
        props.mb != undefined ? {marginBottom: props.mb} : null,
        props.mt != undefined ? {marginTop: props.mt} : null,
        props.r != undefined ? {borderRadius: props.r} : null,
        props.width != undefined ? {width: props.width} : null,
        props.maxWidth != undefined ? {maxWidth: props.maxWidth} : null,
        props.p != undefined ? {padding: props.p} : null,
        props.pl != undefined ? {paddingLeft: props.pl} : null,
        props.pr != undefined ? {paddingRight: props.pr} : null,
        props.pb != undefined ? {paddingBottom: props.pb} : null,
        props.pt != undefined ? {paddingTop: props.pt} : null,
        props.style,
      ]}
      onPress={
        props.onPress != undefined
          ? async () => {
              props.onPress();
            }
          : null
      }
      activeOpacity={props.o != undefined ? props.o : 0.7}
      disabled={props.disabled != undefined ? props.disabled : false}>
      <LinearGradient
        start={{x: 0, y: 0.8}}
        locations={[0.1, 0.9]}
        end={{x: 0.8, y: 0}}
        colors={[colors.blue, colors.pink]}
        style={styleButton.gradient}>
        <Text
          pb={props.pb ? props.pb : 0}
          pt={props.pt ? props.pt : 0}
          color={colors.white}
          size={17}>
          {props.text}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};
export const ButtonViolet = props => {
  return (
    <TouchableOpacity
      style={[
        {backgroundColor: colors.yellow},
        props.red != undefined ? styles.bgRed : styles.bgBlack,
        props.ml != undefined ? {marginLeft: props.ml} : null,
        props.mr != undefined ? {marginRight: props.mr} : null,
        props.mb != undefined ? {marginBottom: props.mb} : null,
        props.mt != undefined ? {marginTop: props.mt} : null,
        props.r != undefined ? {borderRadius: props.r} : null,
        props.width != undefined ? {width: props.width} : null,
        props.maxWidth != undefined ? {maxWidth: props.maxWidth} : null,
        props.p != undefined ? {padding: props.p} : null,
        props.pl != undefined ? {paddingLeft: props.pl} : null,
        props.pr != undefined ? {paddingRight: props.pr} : null,
        props.pb != undefined ? {paddingBottom: props.pb} : null,
        props.pt != undefined ? {paddingTop: props.pt} : null,
        styleButton.violet,
        props.loading == true ? {opacity: 0.6} : 1,
        props.style,
      ]}
      onPress={
        props.onPress != undefined
          ? async () => {
              props.onPress();
            }
          : null
      }
      activeOpacity={props.o != undefined ? props.o : 0.7}
      disabled={
        props.disabled != undefined
          ? props.disabled
          : props.loading == true
          ? true
          : false
      }>
      {props.loading == true ? (
        <Flex center middle>
          <Text color={colors.white} size={15}>
            PLEASE WAIT
          </Text>
          <Text ml={10}>
            <ActivityIndicator
              size={20}
              style={{position: 'relative', marginTop: 20}}
              color="rgba(255,255,255,.6)"
            />
          </Text>
        </Flex>
      ) : (
        <Text color={colors.white} size={15}>
          {props.text}
        </Text>
      )}
    </TouchableOpacity>
  );
};
const styleButton = StyleSheet.create({
  btn: {
    width: '100%',
    padding: 0,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradient: {
    overflow: 'hidden',
    borderRadius: 50,
    padding: 0,
    paddingBottom: 10,
    paddingTop: 10,
    display: 'flex',
    alignItems: 'center',
  },
  violet: {
    overflow: 'hidden',
    borderRadius: 50,
    padding: 10,
    display: 'flex',
    alignItems: 'center',
  },
});
export const Div = props => {
  return (
    <View
      style={[
        {position: 'relative'},
        props.br != undefined ? {borderRadius: props.br} : null,

        props.bg != undefined ? {backgroundColor: props.bg} : null,

        props.ml != undefined ? {marginLeft: props.ml} : null,
        props.mr != undefined ? {marginRight: props.mr} : null,
        props.mb != undefined ? {marginBottom: props.mb} : null,
        props.mt != undefined ? {marginTop: props.mt} : null,

        props.p != undefined ? {padding: props.p} : null,
        props.pl != undefined ? {paddingLeft: props.pl} : null,
        props.pr != undefined ? {paddingRight: props.pr} : null,
        props.pb != undefined ? {paddingBottom: props.pb} : null,
        props.pt != undefined ? {paddingTop: props.pt} : null,

        props.l != undefined ? {left: props.l} : null,
        props.r != undefined ? {right: props.r} : null,
        props.b != undefined ? {bottom: props.b} : null,
        props.t != undefined ? {top: props.t} : null,

        props.o != undefined ? {borderRadius: props.o} : null,
        props.otl != undefined ? {borderTopLeftRadius: props.otl} : null,
        props.otr != undefined ? {borderTopRightRadius: props.otr} : null,
        props.obl != undefined ? {borderBottomLeftRadius: props.obl} : null,
        props.obr != undefined ? {borderBottomRightRadius: props.obr} : null,

        props.width != undefined ? {width: props.width} : null,
        props.height != undefined ? {height: props.height} : null,

        props.maxheight != undefined ? {maxheight: props.maxheight} : null,
        props.minheight != undefined ? {minheight: props.minheight} : null,

        props.minwidth != undefined ? {minWidth: props.minwidth} : null,
        props.maxwidth != undefined
          ? {maxWidth: props.maxwidth}
          : {maxWidth: '100%'},

        props.style,
      ]}>
      {props.children}
    </View>
  );
};
export const Text = props => {
  return (
    <TextHelper
      style={[
        props.color != undefined ? {color: props.color} : {color: colors.black},
        props.bg != undefined ? {backgroundColor: props.bg} : null,
        props.size != undefined ? {fontSize: props.size} : {fontSize: 13},
        props.font != undefined
          ? {fontFamily: props.font}
          : {fontFamily: fonts.mr},
        props.center != undefined ? {textAlign: 'center'} : null,
        props.right != undefined ? {textAlign: 'right'} : null,
        props.ml != undefined ? {marginLeft: props.ml} : null,
        props.mr != undefined ? {marginRight: props.mr} : null,
        props.mb != undefined ? {marginBottom: props.mb} : null,
        props.mt != undefined ? {marginTop: props.mt} : null,
        props.pl != undefined ? {paddingLeft: props.pl} : null,
        props.pr != undefined ? {paddingRight: props.pr} : null,
        props.pb != undefined ? {paddingBottom: props.pb} : null,
        props.pt != undefined ? {paddingTop: props.pt} : null,
        props.lineh != undefined ? {lineHeight: props.lineh} : null,
        props.s != undefined ? {letterSpacing: props.s} : null,
        props.width != undefined ? {width: props.width} : null,
        props.upper != undefined ? {textTransform: 'uppercase'} : null,
        props.bold != undefined ? {fontWeight: 'bold'} : null,
        {position: 'relative'},
        props.l != undefined ? {left: props.l} : null,
        props.r != undefined ? {right: props.r} : null,
        props.b != undefined ? {bottom: props.b} : null,
        props.t != undefined ? {top: props.t} : null,

        props.style,
        styles.maxWidth,
      ]}
      numberOfLines={props.line != undefined ? props.line : null}>
      {props.children}
    </TextHelper>
  );
};

export const Icon = props => {
  return (
    <TextHelper
      style={[
        props.color != undefined ? {color: props.color} : {color: colors.black},
        props.size != undefined ? {fontSize: props.size} : {fontSize: 13},
        props.font != undefined
          ? {fontFamily: props.font}
          : {fontFamily: fonts.GM},
      ]}>
      {props.name}
    </TextHelper>
  );
};

export const Flex = props => {
  return (
    <View
      style={[
        {width: props.width, display: 'flex', position: 'relative'},

        props.bg != undefined ? {backgroundColor: props.bg} : null,

        props.height != undefined ? {height: props.height} : null,

        props.column != undefined
          ? {flexDirection: 'column'}
          : {flexDirection: 'row'},
        props.middle != undefined ? {alignItems: 'center'} : '',
        props.bottom != undefined ? {alignItems: 'flex-end'} : '',
        props.baseline != undefined ? {alignItems: 'baseline'} : '',
        props.stretch != undefined ? {alignItems: 'stretch'} : '',
        props.spaceb != undefined ? {justifyContent: 'space-between'} : '',
        props.spacea != undefined ? {justifyContent: 'space-around'} : '',
        props.end != undefined ? {justifyContent: 'flex-end'} : '',
        props.center != undefined ? {justifyContent: 'center'} : '',
        props.right != undefined ? {justifyContent: 'flex-end'} : '',
        props.cover != undefined ? {minHeight: screen.h('97%')} : '',
        props.full != undefined ? {minHeight: screen.h('91%')} : '',

        props.ml != undefined ? {marginLeft: props.ml} : null,
        props.mr != undefined ? {marginRight: props.mr} : null,
        props.mb != undefined ? {marginBottom: props.mb} : null,
        props.mt != undefined ? {marginTop: props.mt} : null,

        props.l != undefined ? {left: props.l} : null,
        props.r != undefined ? {right: props.r} : null,
        props.b != undefined ? {bottom: props.b} : null,
        props.t != undefined ? {top: props.t} : null,

        props.wrap != undefined ? {flexWrap: 'wrap'} : null,

        props.width != undefined ? {width: props.width} : null,

        props.maxheight != undefined ? {maxheight: props.maxheight} : null,
        props.minheight != undefined ? {minheight: props.minheight} : null,

        props.minwidth != undefined ? {minWidth: props.minwidth} : null,
        props.maxwidth != undefined
          ? {maxWidth: props.maxwidth}
          : {maxWidth: '100%'},

        props.p != undefined ? {padding: props.p} : null,
        props.o != undefined ? {borderRadius: props.o} : null,
        props.otl != undefined ? {borderTopLeftRadius: props.otl} : null,
        props.otr != undefined ? {borderTopRightRadius: props.otr} : null,
        props.obl != undefined ? {borderBottomLeftRadius: props.obl} : null,
        props.obr != undefined ? {borderBottomRightRadius: props.obr} : null,

        props.pl != undefined ? {paddingLeft: props.pl} : null,
        props.pr != undefined ? {paddingRight: props.pr} : null,
        props.pb != undefined ? {paddingBottom: props.pb} : null,
        props.pt != undefined ? {paddingTop: props.pt} : null,

        props.style != undefined ? props.style : null,
      ]}>
      {props.children}
    </View>
  );
};

export const Container = props => {
  return (
    <View
      style={[
        styles.container,
        {position: 'relative'},
        props.bg != undefined ? {backgroundColor: props.bg} : null,

        props.mb != undefined ? {marginBottom: props.mb} : null,
        props.mt != undefined ? {marginTop: props.mt} : null,

        props.p != undefined ? {padding: props.p} : null,
        props.pl != undefined ? {paddingLeft: props.pl} : null,
        props.pr != undefined ? {paddingRight: props.pr} : null,
        props.pb != undefined ? {paddingBottom: props.pb} : null,
        props.pt != undefined ? {paddingTop: props.pt} : null,

        props.l != undefined ? {left: props.l} : null,
        props.r != undefined ? {right: props.r} : null,
        props.b != undefined ? {bottom: props.b} : null,
        props.t != undefined ? {top: props.t} : null,

        props.width != undefined ? {width: props.width} : null,
        props.height != undefined ? {height: props.height} : null,

        props.style != undefined ? props.style : null,
      ]}>
      {props.children}
    </View>
  );
};

export const Input = props => {
  return (
    <Flex
      middle
      width="100%"
      height={30}
      p={0}
      style={[styleInput.border, props.styles]}
      ml={props.ml}
      mt={props.mt}
      mb={props.mb}
      mr={props.r}>
      {props.icontype == 'a' ? (
        <AntDesign name={props.icon} size={18} color="#548dda"></AntDesign>
      ) : (
        <Entypo name={props.icon} size={18} color="#548dda"></Entypo>
      )}

      <TextInput
        style={styleInput.textBox}
        placeholderTextColor="#333"
        {...props}
      />
    </Flex>
  );
};
export const InputBlue = props => {
  return (
    <Flex
      middle
      width="100%"
      height={40}
      p={0}
      style={[styleInput.borderBlue, props.styles]}
      ml={props.ml}
      mt={props.mt}
      mb={props.mb}
      mr={props.r}>
      {props.icontype == 'a' ? (
        <AntDesign name={props.icon} size={18} color={colors.tute}></AntDesign>
      ) : (
        <Entypo name={props.icon} size={18} color={colors.tute}></Entypo>
      )}

      <TextInput
        style={
          props.full != undefined
            ? styleInput.textBoxBlueFull
            : styleInput.textBoxBlue
        }
        placeholderTextColor="#aaa"
        {...props}
      />
    </Flex>
  );
};
export const InputBlueText = props => {
  return (
    <Flex
      middle
      width="100%"
      height={40}
      p={0}
      style={[styleInput.borderBlue, props.styles]}
      ml={props.ml}
      mt={props.mt}
      mb={props.mb}
      mr={props.r}>
      {props.icontype == 'a' ? (
        <AntDesign
          name={props.icon}
          size={18}
          color={colors.violet}></AntDesign>
      ) : (
        <Entypo name={props.icon} size={18} color={colors.violet}></Entypo>
      )}
      <TouchableOpacity {...props} style={{width: '100%'}} activeOpacity={0.8}>
        <Text style={styleInput.textBoxBlue}>{props.value}</Text>
      </TouchableOpacity>
    </Flex>
  );
};


// export const InputDropdown = ({
//   value,
//   placeholder,
//   icon,
//   icontype = 'a',
//   onToggle,
//   isOpen,
//   data = [],
//   onSelect,
//   mt,
//   mb,
//   ml,
//   mr,
//   r,
//   styles: customStyles,
//   onClear, // ✅ added clear prop
// }) => {
//   return (
//     <View
//       style={{
//         marginTop: mt,
//         marginBottom: mb,
//         marginLeft: ml,
//         marginRight: mr,
//         position:"relative"
//       }}>
//       {/* Trigger Input */}
//       <TouchableOpacity activeOpacity={0.8} onPress={onToggle}>
//         <Flex
//           middle
//           width="100%"
//           height={40}
//           p={0}
//           style={[
//             styleInput.borderBlue,
//             customStyles,
//             {flexDirection: 'row', alignItems: 'center'},
//           ]}>
//           {/* Left Icon + Text + Clear */}
//           <Flex style={{flex: 1, flexDirection: 'row', alignItems: 'center'}}>
//             {/* Icon */}
//             {icontype === 'a' ? (
//               <AntDesign name={icon} size={18} color={colors.tute} />
//             ) : (
//               <Entypo name={icon} size={18} color={colors.tute} />
//             )}

//             {/* Value or Placeholder */}
//             <TextHelper
//               numberOfLines={1}
//               style={[
//                 styleInput.textBoxBlue,
//                 {
//                   color: value ? '#777' : '#aaa',
//                   flex: 1,
//                   marginLeft: 3,
//                 },
//               ]}>
//               {value || placeholder}
//             </TextHelper>

//             {/* Clear Icon */}
//             {value && onClear ? (
//               <TouchableOpacity
//                 onPress={e => {
//                   e.stopPropagation();
//                   onClear();
//                 }}
//                 style={{paddingHorizontal: 3}}>
//                 <AntDesign name="closecircle" size={16} color="#999" />
//               </TouchableOpacity>
//             ) : null}
//           </Flex>

//           {/* Dropdown Arrow */}
//           <AntDesign
//             name={isOpen ? 'up' : 'down'}
//             size={16}
//             color="#999"
//             style={{marginRight: 10}}
//           />
//         </Flex>
//       </TouchableOpacity>

//       {/* Dropdown List */}
//       {isOpen && (
//         <View style={styleInput.dropdownContainer}>
//           {/* Option to Clear Selection */}
//           <TouchableOpacity
//             style={styleInput.dropdownItem}
//             onPress={() => onSelect(null)}>
//             <TextHelper style={styleInput.dropdownText}>
//               -- Select --
//             </TextHelper>
//           </TouchableOpacity>

//           {/* List from API */}
//           {data.map(item => (
//             <TouchableOpacity
//               key={item.id}
//               style={styleInput.dropdownItem}
//               onPress={() => {
//                 if (value === item.name && onClear) {
//                   onClear();
//                 } else {
//                   onSelect(item);
//                 }
//               }}>
//               <TextHelper style={styleInput.dropdownText}>
//                 {item.name}
//               </TextHelper>
//             </TouchableOpacity>
//           ))}
//         </View>
//       )}
//     </View>
//   );
// };


// export const InputDropdown2 = ({
//   value,
//   placeholder,
//   icon,
//   icontype = 'b',
//   onToggle,
//   isOpen,
//   data = [],
//   onSelect,
//   mt,
//   mb,
//   ml,
//   mr,
//   r,
//   styles: customStyles,
//   onClear, // ✅ new prop
// }) => {
// return (
//   <View
//     style={{
//       marginTop: mt,
//       marginBottom: mb,
//       marginLeft: ml,
//       marginRight: mr,
//       position: 'relative',
//     }}>
//     {/* Trigger Input */}
//     <TouchableOpacity activeOpacity={0.8} onPress={onToggle}>
//       <Flex
//         middle
//         width="100%"
//         height={40}
//         p={0}
//         style={[
//           styleInput.borderBlue,
//           customStyles,
//           {flexDirection: 'row', alignItems: 'center'},
//         ]}>
//         {/* Left: icon + value + clear */}
//         <Flex style={{flex: 1, flexDirection: 'row', alignItems: 'center'}}>
//           {/* Icon */}
//           {icontype === 'b' ? (
//             <AntDesign name={icon} size={18} color={colors.tute} />
//           ) : (
//             <Entypo name={icon} size={18} color={colors.tute} />
//           )}

//           {/* Value / Placeholder */}
//           <TextHelper
//             numberOfLines={1}
//             style={[
//               styleInput.textBoxBlue,
//               {
//                 color: value ? '#777' : '#aaa',
//                 flex: 1, // take up remaining space
//                 marginLeft: 3,
//               },
//             ]}>
//             {value || placeholder}
//           </TextHelper>

//           {/* Clear Icon */}
//           {value && onClear ? (
//             <TouchableOpacity
//               onPress={e => {
//                 e.stopPropagation();
//                 onClear();
//               }}
//               style={{paddingHorizontal: 3}}>
//               <AntDesign name="closecircle" size={16} color="#999" />
//             </TouchableOpacity>
//           ) : null}
//         </Flex>

//         {/* Right: Dropdown Arrow */}
//         <AntDesign
//           name={isOpen ? 'up' : 'down'}
//           size={16}
//           color="#999"
//           style={{marginRight: 10}}
//         />
//       </Flex>
//     </TouchableOpacity>

//     {isOpen && (
//       <View style={styleInput.dropdownContainer2}>
//         {/* 🔹 Add 'None' or 'Select...' option at the top */}
//         <TouchableOpacity
//           style={styleInput.dropdownItem2}
//           onPress={() => onSelect(null)} // pass null to deselect
//         >
//           <TextHelper style={styleInput.dropdownText2}>-- Select --</TextHelper>
//         </TouchableOpacity>

//         {/* 🔹 Render actual API data */}
//         {data.map(item => (
//           <TouchableOpacity
//             key={item.id}
//             style={styleInput.dropdownItem2}
//             onPress={() => {
//               // Deselect if the same item is tapped again
//               if (value === item.name && onClear) {
//                 onClear();
//               } else {
//                 onSelect(item);
//               }
//             }}>
//             <TextHelper style={styleInput.dropdownText2}>
//               {item.name}
//             </TextHelper>
//           </TouchableOpacity>
//         ))}
//       </View>
//     )}
//   </View>
// );

// };

export const InputDropdown = ({
  value,
  placeholder,
  icon,
  icontype = 'a',
  onToggle,
  isOpen,
  data = [],
  onSelect,
  mt,
  mb,
  ml,
  mr,
  r,
  styles: customStyles,
  onClear, // ✅ added clear prop
}) => {
  return (
    <View
      style={{
        marginTop: mt,
        marginBottom: mb,
        marginLeft: ml,
        marginRight: mr,
      }}>
      {/* Trigger Input */}
      <TouchableOpacity activeOpacity={0.8} onPress={onToggle}>
        <Flex
          middle
          width="100%"
          height={40}
          p={0}
          style={[
            styleInput.borderBlue,
            customStyles,
            {flexDirection: 'row', alignItems: 'center'},
          ]}>
          {/* Left Icon + Text + Clear */}
          <Flex style={{flex: 1, flexDirection: 'row', alignItems: 'center'}}>
            {/* Icon */}
            {icontype === 'a' ? (
              <AntDesign name={icon} size={18} color={colors.tute} />
            ) : (
              <Entypo name={icon} size={18} color={colors.tute} />
            )}

            {/* Value or Placeholder */}
            <TextHelper
              numberOfLines={1}
              style={[
                styleInput.textBoxBlue,
                {
                  color: value ? '#777' : '#aaa',
                  flex: 1,
                  marginLeft: 3,
                },
              ]}>
              {value || placeholder}
            </TextHelper>

            {/* Clear Icon */}
            {value && onClear ? (
              <TouchableOpacity
                onPress={e => {
                  e.stopPropagation();
                  onClear();
                }}
                style={{paddingHorizontal: 3}}>
                <AntDesign name="closecircle" size={16} color="#999" />
              </TouchableOpacity>
            ) : null}
          </Flex>

          {/* Dropdown Arrow */}
          <AntDesign
            name={isOpen ? 'up' : 'down'}
            size={16}
            color="#999"
            style={{marginRight: 10}}
          />
        </Flex>
      </TouchableOpacity>

      {/* Dropdown List */}
      {isOpen && (
        <View
          style={{
            maxHeight: 150, // ✅ fixes height so it won’t overlap button
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 6,
            marginTop: 4,
          }}>
          <ScrollView nestedScrollEnabled>
            {/* Option to Clear Selection */}
            <TouchableOpacity
              style={styleInput.dropdownItem}
              onPress={() => onSelect(null)}>
              <TextHelper style={styleInput.dropdownText}>
                -- Select --
              </TextHelper>
            </TouchableOpacity>

            {/* List from API */}
            {data.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styleInput.dropdownItem}
                onPress={() => {
                  if (value === item.name && onClear) {
                    onClear();
                  } else {
                    onSelect(item);
                  }
                }}>
                <TextHelper style={styleInput.dropdownText}>
                  {item.name}
                </TextHelper>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};


export const InputDropdown2 = ({
  value,
  placeholder,
  icon,
  icontype = 'b',
  onToggle,
  isOpen,
  data = [],
  onSelect,
  mt,
  mb,
  ml,
  mr,
  r,
  styles: customStyles,
  onClear,
}) => {
  return (
    <View
      style={{
        marginTop: mt,
        marginBottom: mb,
        marginLeft: ml,
        marginRight: mr,
        position: 'relative',
      }}>
      {/* Trigger Input */}
      <TouchableOpacity activeOpacity={0.8} onPress={onToggle}>
        <Flex
          middle
          width="100%"
          height={40}
          p={0}
          style={[
            styleInput.borderBlue,
            customStyles,
            {flexDirection: 'row', alignItems: 'center'},
          ]}>
          {/* Left: icon + value + clear */}
          <Flex style={{flex: 1, flexDirection: 'row', alignItems: 'center'}}>
            {/* Icon */}
            {icontype === 'b' ? (
              <AntDesign name={icon} size={18} color={colors.tute} />
            ) : (
              <Entypo name={icon} size={18} color={colors.tute} />
            )}

            {/* Value / Placeholder */}
            <TextHelper
              numberOfLines={1}
              style={[
                styleInput.textBoxBlue,
                {
                  color: value ? '#777' : '#aaa',
                  flex: 1,
                  marginLeft: 3,
                },
              ]}>
              {value || placeholder}
            </TextHelper>

            {/* Clear Icon */}
            {value && onClear ? (
              <TouchableOpacity
                onPress={e => {
                  e.stopPropagation();
                  onClear();
                }}
                style={{paddingHorizontal: 3}}>
                <AntDesign name="closecircle" size={16} color="#999" />
              </TouchableOpacity>
            ) : null}
          </Flex>

          {/* Right: Dropdown Arrow */}
          <AntDesign
            name={isOpen ? 'up' : 'down'}
            size={16}
            color="#999"
            style={{marginRight: 10}}
          />
        </Flex>
      </TouchableOpacity>

      {/* Dropdown List */}
      {isOpen && (
        <View style={[styleInput.dropdownContainer2, {maxHeight: 200}]}>
          <ScrollView nestedScrollEnabled={true}>
            {/* 🔹 Add 'None' or 'Select...' option at the top */}
            <TouchableOpacity
              style={styleInput.dropdownItem2}
              onPress={() => onSelect(null)}>
              <TextHelper style={styleInput.dropdownText2}>
                -- Select --
              </TextHelper>
            </TouchableOpacity>

            {/* 🔹 Render actual API data */}
            {data.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styleInput.dropdownItem2}
                onPress={() => {
                  if (value === item.name && onClear) {
                    onClear();
                  } else {
                    onSelect(item);
                  }
                }}>
                <TextHelper style={styleInput.dropdownText2}>
                  {item.name}
                </TextHelper>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};


export const InputDropdown3 = ({
  value,
  placeholder,
  icon,
  icontype = 'b',
  onToggle,
  isOpen,
  data = [],
  onSelect,
  mt,
  mb,
  ml,
  mr,
  r,
  styles: customStyles,
}) => {
  const [searchText, setSearchText] = useState('');

  // 🔎 Filter list by search text
  const filteredData = data.filter(item =>
    item.name.toLowerCase().startsWith(searchText.toLowerCase()),
  );

  return (
    <View
      style={{
        marginTop: mt,
        marginBottom: mb,
        marginLeft: ml,
        marginRight: mr,
        position: 'relative',
      }}>
      {/* Trigger Input */}
      <TouchableOpacity activeOpacity={0.8} onPress={onToggle}>
        <Flex
          middle
          width="100%"
          height={40}
          p={0}
          style={[
            styleInput.borderBlue,
            customStyles,
            {flexDirection: 'row', alignItems: 'center'},
          ]}>
          {/* Left: icon + value */}
          <Flex style={{flex: 1, flexDirection: 'row', alignItems: 'center'}}>
            {icontype === 'b' ? (
              <AntDesign name={icon} size={18} color={colors.tute} />
            ) : (
              <Entypo name={icon} size={18} color={colors.tute} />
            )}

            <TextHelper
              numberOfLines={1}
              style={[
                styleInput.textBoxBlue,
                {
                  color: value ? '#777' : '#aaa',
                  flex: 1,
                  marginLeft: 3,
                },
              ]}>
              {value || placeholder}
            </TextHelper>
          </Flex>

          <AntDesign
            name={isOpen ? 'up' : 'down'}
            size={16}
            color="#999"
            style={{marginRight: 10}}
          />
        </Flex>
      </TouchableOpacity>

      {/* Dropdown List */}
      {isOpen && (
        <View style={[styleInput.dropdownContainer2, {maxHeight: 250}]}>
          {/* 🔎 Search Box */}
          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Search..."
            style={styleInput.searchBox}
            placeholderTextColor="#999"
          />

          <ScrollView nestedScrollEnabled={true}>
            {/* Default option */}
            <TouchableOpacity
              style={styleInput.dropdownItem2}
              onPress={() => {
                onSelect(null);
                setSearchText('');
              }}>
              <TextHelper style={styleInput.dropdownText2}>
                -- Select --
              </TextHelper>
            </TouchableOpacity>

            {/* Filtered results */}
            {filteredData.length > 0 ? (
              filteredData.map(item => (
                <TouchableOpacity
                  key={item.id}
                  style={styleInput.dropdownItem2}
                  onPress={() => {
                    onSelect(item);
                    setSearchText('');
                  }}>
                  <TextHelper style={styleInput.dropdownText2}>
                    {item.name}
                  </TextHelper>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styleInput.dropdownItem2}>
                <TextHelper style={styleInput.dropdownText2}>
                  No results found
                </TextHelper>
              </View>
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
};



const styleInput = StyleSheet.create({
  border: {
    borderBottomWidth: 1,
    borderBottomColor: '#548dda',
  },
  borderBlue: {
    borderBottomWidth: 1,
    borderBottomColor: colors.tute,
  },
  textBoxBlue: {
    paddingLeft: 10,
    width: '63%',
    // maxWidth: '63%',
    maxWidth: '63%',
    color: '#777',
    paddingTop: 10,
    // borderWidth: 1,
    paddingBottom: 10,
  },
  textBoxBlueFull: {
    width: '93%',
    maxWidth: '93%',
    maxWidth: '93%',
    paddingLeft: 10,
    color: '#777',
    paddingTop: 0,
    paddingBottom: 0,
  },
  textBox: {
    paddingLeft: 10,
    width: '93%',
    maxWidth: '93%',
    maxWidth: '93%',
    // color: '#fff',
     color: '#333',

    
    paddingTop: 0,
    paddingBottom: 0,
  },

  // 🔽 Dropdown specific styles
  dropdownContainer: {
    position: 'absolute', // ✅ Float above
    top: 45, // ⬆️ Adjust this to match your input height
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.tute,
    maxHeight: 200, // ✅ Scroll if content overflows
    overflow: 'hidden',

    // 🔽 Shadow (iOS + Android)
    zIndex: 9999,
    elevation: 10, // Android shadow
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  dropdownText: {
    fontSize: 14,
    color: colors.violet,
    fontFamily: fonts.mm,
  },
  // 🔽 Dropdown specific styles
  dropdownContainer2: {
    position: 'absolute', 
    top: 45, 
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.tute,
    maxHeight: 200, 
    overflow: 'hidden',

    // 🔽 Shadow (iOS + Android)
    zIndex: 9999,
    elevation: 10, 
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  dropdownItem2: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  dropdownText2: {
    fontSize: 14,
    color: colors.violet,
    fontFamily: fonts.mm,
  },

  // 🔽 Search box styles (to match dropdown look)
  searchBox: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    fontSize: 14,
    color: colors.violet,
    fontFamily: fonts.mm,
    backgroundColor: '#fff',
  },
  searchInput: {
    fontSize: 14,
    color: colors.violet,
    fontFamily: fonts.mm,
    paddingVertical: 6,
  },
});


