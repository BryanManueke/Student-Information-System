import { StyleSheet } from 'react-native';

export const dashboardStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#1E3A8A',
    },
    container: {
        flex: 1,
        backgroundColor: '#F1F5F9',
    },
    header: {
        backgroundColor: '#1E3A8A',
        paddingVertical: 16,
        paddingHorizontal: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#3B82F6',
    },
    headerTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoPlaceholder: {
        backgroundColor: '#2563EB',
        width: 45,
        height: 45,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    headerTitle: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    headerSubtitle: {
        color: '#93C5FD',
        fontSize: 12,
        fontWeight: '500',
    },
    logoutButton: {
        backgroundColor: '#FFF',
        padding: 8,
        borderRadius: 8,
    },
    navBar: {
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    navItemsContainer: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        gap: 10,
    },
    contentArea: {
        flex: 1,
    },
    contentScroll: {
        padding: 16,
        paddingBottom: 40,
    }
});
