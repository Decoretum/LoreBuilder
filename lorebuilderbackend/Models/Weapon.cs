using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

public class Weapon 
{
    [Key]
    public int id { get; set; }

    [ForeignKey("char_id")]
    public Character character { get; set; }

    [Column(TypeName ="varchar(20)")]
    public string name { get; set; }

    [Column(TypeName ="text")]
    public string description { get; set; }

    [Column(TypeName ="varchar[]")]
    public string[] fileNames { get; set; }

    [Column(TypeName ="varchar(20)")]
    public string type { get; set; }
}