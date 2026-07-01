import React, { Component } from "react";
import { StyleSheet, View } from "react-native";

interface IProps {
  width?: number;
  height?: number;
  redlinewidth?: number;
  redlinebottom?: number;
  borderColor?: string;
  borderWidth?: number;
}
export default class BarcodeFinder extends Component<IProps> {
  constructor(props) {
    super(props);
  }

  getSizeStyles() {
    return {
      width: this.props.width,
      height: this.props.height,
      redlinewidth: this.props.redlinewidth,
      redlinebottom: this.props.redlinebottom
    };
  }

  render() {
    return (
      <View style={[styles.container]}>
        <View style={[styles.finder, this.getSizeStyles()]}>
          <View
            style={[
              { borderColor: this.props.borderColor },
              styles.topLeftEdge,
              {
                borderLeftWidth: this.props.borderWidth,
                borderTopWidth: this.props.borderWidth
              }
            ]}
          />
          <View
            style={[
              { borderColor: this.props.borderColor },
              styles.topRightEdge,
              {
                borderRightWidth: this.props.borderWidth,
                borderTopWidth: this.props.borderWidth
              }
            ]}
          />
          <View
            style={[
              { borderColor: this.props.borderColor },
              styles.bottomLeftEdge,
              {
                borderLeftWidth: this.props.borderWidth,
                borderBottomWidth: this.props.borderWidth
              }
            ]}
          />
          <View
            style={[
              { borderColor: this.props.borderColor },
              styles.bottomRightEdge,
              {
                borderRightWidth: this.props.borderWidth,
                borderBottomWidth: this.props.borderWidth
              }
            ]}
          />
          <View style={[
            { borderColor: "red" },
            styles.redLine,
            { borderWidth: 1 },
            {
              width: this.props.redlinewidth,
              bottom: this.props.redlinebottom,
            }
          ]} />
        </View>
      </View>
    );
  }
}


var styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  },
  finder: {
    alignItems: "center",
    justifyContent: "center"
  },
  topLeftEdge: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 40,
    height: 20
  },
  topRightEdge: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 40,
    height: 20
  },
  bottomLeftEdge: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: 40,
    height: 20
  },
  bottomRightEdge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 40,
    height: 20
  },
  redLine: {
    position: "absolute",

    opacity: 0.5
  }
});