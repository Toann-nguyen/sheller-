import React from 'react';
import { StyleSheet, Text } from 'react-native';
interface IProps {
    message: any
}
export const TextError = ({ message }: IProps) => {
    if (!message) return null;
    return (
        <Text style={styles.txt}>{message}</Text>
    );
}

const styles = StyleSheet.create({
    txt: {
        fontSize: 12,
        color: 'red'
    }
})