// Initialize the dropdown with member data
document.addEventListener('DOMContentLoaded', function() {
    const dropdown = document.getElementById('customDropdown');
    const dropdownHeader = document.getElementById('dropdownHeader');
    const dropdownContent = document.getElementById('dropdownContent');
    const dropdownOptions = document.getElementById('dropdownOptions');
    const searchInput = document.getElementById('searchInput');
    const resetBtn = document.getElementById('resetBtn');
    const memberDetails = document.getElementById('memberDetails');
    const jodiButton = document.getElementById('jodiButton');
    
    let selectedIndex = null;
    let filteredData = [...membersData];
    
    // Populate dropdown with member data
    function populateDropdown(data) {
        dropdownOptions.innerHTML = '';
        
        if (data.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'dropdown-option';
            noResults.textContent = 'No members found';
            noResults.style.cursor = 'default';
            noResults.style.color = '#999';
            dropdownOptions.appendChild(noResults);
            return;
        }
        
        data.forEach((member, index) => {
            const option = document.createElement('div');
            option.className = 'dropdown-option';
            option.textContent = `${member.name} - ${member.wingFlat}`;
            option.dataset.index = membersData.indexOf(member);
            
            option.addEventListener('click', function() {
                selectMember(parseInt(this.dataset.index));
            });
            
            dropdownOptions.appendChild(option);
        });
    }
    
    // Select a member
    function selectMember(index) {
        selectedIndex = index;
        const selectedMember = membersData[index];
        const placeholder = dropdownHeader.querySelector('.dropdown-placeholder');
        placeholder.textContent = `${selectedMember.name} - ${selectedMember.wingFlat}`;
        placeholder.style.color = '#333';
        
        // Update selected state in options
        dropdownOptions.querySelectorAll('.dropdown-option').forEach(opt => {
            opt.classList.remove('selected');
            if (parseInt(opt.dataset.index) === index) {
                opt.classList.add('selected');
            }
        });
        
        displayMemberDetails(selectedMember);
        memberDetails.classList.remove('hidden');
        closeDropdown();
    }
    
    // Reset dropdown
    function resetDropdown() {
        selectedIndex = null;
        const placeholder = dropdownHeader.querySelector('.dropdown-placeholder');
        placeholder.textContent = '-- Select a Member --';
        placeholder.style.color = '#999';
        
        searchInput.value = '';
        filteredData = [...membersData];
        populateDropdown(filteredData);
        
        memberDetails.classList.add('hidden');
        closeDropdown();
    }
    
    // Filter members based on search
    function filterMembers(searchTerm) {
        const term = searchTerm.toLowerCase().trim();
        filteredData = membersData.filter(member => {
            const name = member.name.toLowerCase();
            const wingFlat = member.wingFlat.toLowerCase();
            return name.includes(term) || wingFlat.includes(term);
        });
        populateDropdown(filteredData);
    }
    
    // Open dropdown
    function openDropdown() {
        dropdownContent.classList.add('show');
        dropdownHeader.classList.add('active');
        searchInput.focus();
    }
    
    // Close dropdown
    function closeDropdown() {
        dropdownContent.classList.remove('show');
        dropdownHeader.classList.remove('active');
    }
    
    // Toggle dropdown
    dropdownHeader.addEventListener('click', function(e) {
        if (dropdownContent.classList.contains('show')) {
            closeDropdown();
        } else {
            openDropdown();
        }
    });
    
    // Handle search input
    searchInput.addEventListener('input', function() {
        filterMembers(this.value);
    });
    
    // Handle reset button
    resetBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        resetDropdown();
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!dropdown.contains(e.target)) {
            closeDropdown();
        }
    });
    
    // Handle PDF button click
    jodiButton.addEventListener('click', function() {
        window.open('jodi.pdf', '_blank');
    });
    
    // Function to display member details
    function displayMemberDetails(member) {
        document.getElementById('memberName').textContent = member.name;
        document.getElementById('wingFlat').textContent = member.wingFlat;
        document.getElementById('flatSelected').textContent = member.flatSelected;
    }
    
    // Initialize dropdown
    populateDropdown(membersData);
});


